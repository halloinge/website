import Image from "next/image";

export default function OmatMark() {
  return (
    <Image
      src="/icon.svg"
      alt=""
      width={36}
      height={36}
      loading="eager"
      style={{ width: "1.1em", height: "1.1em", flexShrink: 0 }}
    />
  );
}
