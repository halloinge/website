#!/bin/bash
# Offline config-only modification of a private clone of the neutral template.
set -Eeuo pipefail
image=/work/installer.img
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

node /opt/omat/personalize-files.cjs
sync
for ((i=${#loops[@]}-1;i>=0;i--)); do
  umount "${mounts[i]}"
  kind=$(blkid -o value -s TYPE "${loops[i]}")
  if [ "$kind" = ext4 ]; then e2fsck -fn "${loops[i]}"; else fsck.fat -n "${loops[i]}"; fi
  losetup -d "${loops[i]}"
  unset 'mounts[i]' 'loops[i]'
done
trap - EXIT
