import Image from "next/image";

const clientLogos = [
  { file: "nnpc-nuims.webp", name: "NNPC Upstream Investment Management Services", width: 264, height: 150 },
  { file: "74.png", name: "FCMB Pensions", width: 134, height: 156 },
  { file: "78.png", name: "Nigerian Airspace Management Agency", width: 148, height: 165 },
  { file: "80.png", name: "Symverge", width: 238, height: 139 },
  { file: "86.png", name: "Fortis International Security", width: 249, height: 76 },
  { file: "62.png", name: "Da Bang Café", width: 169, height: 145 },
  { file: "76.png", name: "Light of Guidance", width: 250, height: 104 },
  { file: "70.png", name: "Ateef Law", width: 111, height: 162 },
  { file: "68.png", name: "Arwaski General Services", width: 225, height: 130 },
  { file: "82.png", name: "Vinicius International Limited", width: 174, height: 174 },
  { file: "84.png", name: "Flore", width: 211, height: 73 },
  { file: "64.png", name: "ACCE Abuja", width: 204, height: 170 },
  { file: "66.png", name: "Al Falah Modern Learning Hub", width: 221, height: 140 },
  { file: "72.png", name: "City Boy Movement, Yobe State and APC", width: 301, height: 148 },
  { file: "syrian-diaspora.webp", name: "Syrian Diaspora in Nigeria", width: 376, height: 118 },
  { file: "honey-star.webp", name: "Honey Star", width: 234, height: 156 },
  { file: "barmaram-group.webp", name: "Barmaram Group", width: 248, height: 133 },
  { file: "zaya-and-ryans.webp", name: "Zaya & Ryan’s Restaurant and Sports Lounge", width: 341, height: 151 },
];

export function ClientLogoList() {
  return (
    <ul className="hjmh-client-logos" role="list">
      {clientLogos.map(({ file, name, width, height }) => (
        <li className="hjmh-client-logo" key={file}>
          <div className="hjmh-client-logo-card">
            <Image
              src={`/assets/images/clients/${file}`}
              alt={name}
              width={width}
              height={height}
              unoptimized
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
