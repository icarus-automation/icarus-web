import Image from "next/image";
import { PHONE_H, PHONE_W } from "@/content/leaseting";

/** A phone capture, whole, in a plain bezel. It takes the width it is given. */
export function PhoneFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-[1.4rem] bg-ink p-1.5 shadow-[0_28px_50px_-24px_rgb(10_27_46/0.55)]">
      <Image
        src={src}
        alt={alt}
        width={PHONE_W}
        height={PHONE_H}
        quality={90}
        sizes="220px"
        className="h-auto w-full rounded-[1.05rem]"
      />
    </div>
  );
}
