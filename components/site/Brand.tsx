import Image from "next/image";

export function Brand() {
  return (
    <a className="brand" href="#" aria-label="GrowDesk CRM, back to top">
      <Image src="/img/logo.png" alt="" width={38} height={38} priority />
      Grow<span>Desk</span>
      <b>&nbsp;CRM</b>
    </a>
  );
}
