import awnLogo from "../../assets/logo/awn-logo.png";

interface LogoProps {
  className?: string;
}

function Logo({ className = "" }: LogoProps) {
  return (
    <a
      href="#home"
      className="inline-flex items-center justify-center"
      aria-label="عون - الصفحة الرئيسية"
    >
      <img
        src={awnLogo}
        alt="عون | AWN"
        className={`w-auto object-contain ${className}`}
      />
    </a>
  );
}

export default Logo;