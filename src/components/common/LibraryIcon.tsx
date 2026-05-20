interface LibraryIconProps {
  className?: string;
}

export default function LibraryIcon({ className }: LibraryIconProps) {
  return (
    <svg
      className={className}
      width="19"
      height="14"
      viewBox="0 0 19 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <mask id="path-1-inside-1_1_233" fill="white">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M13.7058 0C9.75843 0 9.26067 2.25 9.26067 2.25C9.26067 2.25 8.76291 0 4.81555 0C0.868188 0 0 2.25 0 2.25V11.44H1.62062C3.12709 10.4215 5.88201 10.4702 7.49159 11.3356C8.29113 11.7655 8.91091 12.4046 9.26067 13.16C9.61234 12.4065 10.2329 11.7695 11.0323 11.3415C12.6429 10.4791 15.3956 10.4324 16.9007 11.45H18.5213V2.25C18.5213 2.25 17.6532 0 13.7058 0Z"
        />
      </mask>
      <path
        d="M9.26067 2.25L8.28428 2.466H10.2371L9.26067 2.25ZM0 2.25L-0.932956 1.89001L-1 2.06376V2.25H0ZM0 11.44H-1V12.44H0V11.44ZM1.62062 11.44V12.44H1.92693L2.1807 12.2684L1.62062 11.44ZM7.49159 11.3356L7.96515 10.4548L7.49159 11.3356ZM9.26067 13.16L8.35323 13.5802L9.25708 15.5322L10.1668 13.5829L9.26067 13.16ZM11.0323 11.3415L11.5043 12.2231L11.0323 11.3415ZM16.9007 11.45L16.3406 12.2784L16.5944 12.45H16.9007V11.45ZM18.5213 11.45V12.45H19.5213V11.45H18.5213ZM18.5213 2.25H19.5213V2.06376L19.4543 1.89001L18.5213 2.25Z"
        fill="black"
        mask="url(#path-1-inside-1_1_233)"
      />
      <path d="M9.26074 2.25V13.16" stroke="black" strokeWidth="1" />
    </svg>
  );
}
