#!/bin/bash
# Run only inside the privileged image-tools container after balena preload.
# Every loop device below is allocated from this image, never a physical disk.
set -Eeuo pipefail
trap 'echo "Image step failed at line $LINENO" >&2' ERR
image=/work/installer.img
mode=${IMAGE_BUILDER_MODE:-personalize}
if [ "$mode" = prepare ]; then
  fleet_id=0
else
fleet_id=$(jq -er '.fleetId | select(type == "number" and . > 0)' /work/job-spec.json)
release_id=$(jq -er '.releaseId | select(type == "number" and . > 0)' /work/job-spec.json)
release_commit=$(jq -er '.releaseCommit | select(test("^[a-f0-9]{32}$"))' /work/job-spec.json)
kiosk_url=$(jq -er '.kioskUrl' /work/job-spec.json)
fi
loops=(); mounts=()
cleanup() {
  local i
  for ((i=${#loops[@]}-1;i>=0;i--)); do
    if [ -n "${mounts[i]:-}" ]; then umount "${mounts[i]}" || true; fi
    losetup -d "${loops[i]}" || true
  done
}
trap cleanup EXIT
mount_part() {
  local file=$1 name=$2 dest=$3 info start size sector loop
  info=$(sfdisk --json "$file")
  start=$(jq -er --arg n "$name" '.partitiontable.partitions[] | select(.name==$n) | .start' <<<"$info")
  size=$(jq -er --arg n "$name" '.partitiontable.partitions[] | select(.name==$n) | .size' <<<"$info")
  sector=$(jq -er '.partitiontable.sectorsize' <<<"$info")
  loop=$(losetup --find --show --offset "$((start*sector))" --sizelimit "$((size*sector))" "$file")
  loops+=("$loop")
  mkdir -p "$dest"
  mount "$loop" "$dest"
  mounts+=("$dest")
}
mount_part "$image" flash-rootA /mnt/outer
mount_part "$image" flash-boot /mnt/flashboot
inner=/mnt/outer/opt/balena-image-generic-amd64.balenaos-img
mount_part "$inner" resin-boot /mnt/targetboot
mount_part "$inner" resin-data /mnt/targetdata
mount_part "$inner" resin-rootA /mnt/targetroot
# Confirm this remains exactly the OS/kernel the module bundles were built for.
kernel_tree=$(find /mnt/targetroot/balena/overlay2 -type d -path "*/diff/usr/lib/modules/6.18.48-yocto-standard")
test -n "$kernel_tree"
test -d "$kernel_tree"
if [ "$mode" = prepare ]; then
  # Require pristine upstream media, never strip an existing customer's image.
  jq -e '.applicationId == null and .apiKey == null and .deviceApiKey == null and .uuid == null and .deviceId == null' /mnt/flashboot/config.json >/dev/null
  jq -e '(.apps | length) == 0' /mnt/targetdata/apps.json >/dev/null
else
jq -e --argjson fleet_id "$fleet_id" '.applicationId == $fleet_id and .deviceType == "generic-amd64" and (.uuid == null) and (.deviceId == null) and (.developmentMode != true)' /mnt/flashboot/config.json >/dev/null
# CLI 24 preloader emits RELEASE_ID=None for v3 target-state; use the
# verified numeric release ID consumed by the flasher registration script.
jq -e --arg commit "$release_commit" '.pinDevice == true and ([.apps[].releases | keys[]] == [$commit])' /mnt/targetdata/apps.json >/dev/null
printf 'RELEASE_ID=%s\n' "$release_id" > /mnt/outer/etc/resin-device-pinning.conf
# Only this application's own kiosk is accepted as the preloaded target.
node /opt/omat/verify-payload.cjs --state /mnt/targetdata/apps.json /work/job-spec.json
fi
# Restrict installation to the Latitude's internal NVMe, not other USB disks.
jq '.country="DE" | .installer.target_devices="nvme0n1" | .os.kernel.extraFirmwareVol="extra-firmware"' /mnt/flashboot/config.json > /tmp/config.json
cp /tmp/config.json /mnt/flashboot/config.json
jq 'del(.installer)' /tmp/config.json > /mnt/targetboot/config.json
for boot in /mnt/flashboot /mnt/targetboot; do
  envfile="$boot/EFI/BOOT/grub_extraenv"
  test -f "$envfile" || grub-editenv "$envfile" create
  grub-editenv "$envfile" set 'extra_os_cmdline=snd_intel_dspcfg.dsp_driver=3'
  grub-editenv "$envfile" set 'extra_os_firmware_class_path=firmware_class.path=/var/lib/docker/volumes/extra-firmware/_data'
  mkdir -p "$boot/splash"
  cp /assets/kiosk/balena/splash/omat-boot.png "$boot/splash/balena-logo.png"
done
settings=/mnt/targetdata/docker/volumes/${fleet_id}_settings/_data
firmware=/mnt/targetdata/docker/volumes/extra-firmware/_data
mkdir -p "$settings" "$firmware"
test ! -e "$settings/hardware"
cp -a /assets/payload/hardware "$settings/hardware"
cp -a /assets/payload/firmware/. "$firmware/"
# Set the verified internal speaker, with no inherited Bluetooth pairing.
mkdir -p "$settings/electron"
printf '%s\n' '{"selectedAddress":null,"internalSink":"alsa_output.pci-0000_00_1f.3-platform-sof_sdw.HiFi__hw_sofsoundwire_2__sink"}' > "$settings/electron/audio-output.json"
# No Electron profile, pairing, patient account or wireless credentials copied.
chown -R 0:0 "$settings/hardware" "$firmware"
chmod -R u+rwX,go+rX "$settings/hardware" "$firmware"
# Fail before erasing a disk if this dedicated installer is booted on another model.
mkdir -p /mnt/outer/etc/systemd/system/resin-init-flasher.service.d
cat > /mnt/outer/usr/bin/omat-check-latitude <<'GUARD'
#!/bin/sh
set -eu
test "$(cat /sys/class/dmi/id/sys_vendor)" = 'Dell Inc.'
test "$(cat /sys/class/dmi/id/product_name)" = 'Latitude 7320 Detachable'
test -b /dev/nvme0n1
GUARD
chmod 755 /mnt/outer/usr/bin/omat-check-latitude
cat > /mnt/outer/etc/systemd/system/resin-init-flasher.service.d/10-omat-latitude.conf <<'GUARD'
[Service]
ExecStartPre=/usr/bin/omat-check-latitude
GUARD
sync
node /opt/omat/verify-payload.cjs "$settings/hardware" "$firmware"
# Record only non-secret configuration and the installed driver identities.
jq '{applicationId,deviceType,country,initialDeviceName,developmentMode,installer,os:{kernel:.os.kernel}}' /mnt/flashboot/config.json
for boot in /mnt/flashboot /mnt/targetboot; do grub-editenv "$boot/EFI/BOOT/grub_extraenv" list; done
find "$kernel_tree" -name 'i915*' -o -name 'iwlwifi*' -o -name 'hid-multitouch*' -o -name 'uvcvideo*'
du -sh "$settings/hardware" "$firmware"

for ((i=${#loops[@]}-1;i>=0;i--)); do
  umount "${mounts[i]}"
  kind=$(blkid -o value -s TYPE "${loops[i]}")
  if [ "$kind" = ext4 ]; then e2fsck -fn "${loops[i]}"; else fsck.fat -n "${loops[i]}"; fi
  losetup -d "${loops[i]}"
  unset 'mounts[i]' 'loops[i]'
done
trap - EXIT
