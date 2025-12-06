import Image from "next/image"

interface CompanyInfoItem {
  label: string
  value: string
}

const companyData: CompanyInfoItem[] = [
  {
    label: "Nama",
    value: "PT Berkah Centra Buana",
  },
  {
    label: "Alamat Pabrik",
    value: "Jl. Mayjend Sungkono no.16 B, Kel. Gulomantung Kec. Kebomas, Kab. Gresik Prov. Jawa Timur",
  },
  {
    label: "NPWP",
    value: "28.838.314.4-642.000",
  },
  {
    label: "Jenis Industri",
    value: "Industri bahan NaCN (KBLI 20114)",
  },
  {
    label: "No. Tanda Sah",
    value: "6925/BCB-IND.12/E-TKDN/12/2025",
  },
]

interface ProductData {
  jenisProduk: string
  tipe: string
  spesifikasi: string
  kodeHS: string
  merk: string
  nilaiTKDN: string
  terbilang: string
  standardProduk: string
  sertifikatProduk: string
}

const productData: ProductData[] = [
  {
    jenisProduk: "Natrium Sianida",
    tipe: "Powder",
    spesifikasi: "Kemasan 25 Kg : NaCN 20%,NaCI 20%, CaOH 50%",
    kodeHS: "28371100",
    merk: "-",
    nilaiTKDN: "64,33%",
    terbilang: "Enam puluh empat koma tiga tiga persen",
    standardProduk: "-",
    sertifikatProduk: "-",
  },
]

export default function Home() {
  const logoImageUrl = "/logo.png" // Replace this with your image path in public folder

  return (
    <main className="min-h-screen bg-white p-4">
      <div className=" bg-white border-2 border-blue-300 ">
        {/* Header */}
        <div className="bg-blue-500 text-white p-1 flex items-center gap-3">
          <div className="w-7 h-7 flex-shrink-0">
            <img
                src="./assets/logo-big.png"
                alt="Logo"
              />
          </div>
          <h1 className="text-lg">Validasi Sertifikat TKDN LVI</h1>
        </div>

        {/* Content Area */}
        <div className="space-y-6 py-6 px-8 flex-1 overflow-y-auto">
          {/* Company Info Section */}
          <div>
            <p className="text-lg text-gray-700 mb-6">
              Kementerian Perindustrian menyatakan bahwa perusahaan di bawah ini :
            </p>
            <div className="space-y-4">
              {companyData.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-32 flex-shrink-0">
                    <span className="text-lg text-gray-700 font-medium">{item.label}</span>
                  </div>
                  <div className="text-lg text-gray-500">:</div>
                  <div className="flex-1">
                    <span className="text-lg text-gray-700">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Product Table Section */}
          <div>
            <h2 className="text-lg text-gray-700 mb-4">Daftar Produk TKDN :</h2>
            <div className="">
              <table className="w-full text-lg">
                <thead>
                  <tr className="bg-gray-100 border-b border-gray-300">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">
                      Jenis Produk
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">Tipe</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">
                      Spesifikasi
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">
                      Kode HS
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">Merk</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">
                      Nilai TKDN
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">
                      Terbilang
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">
                      Standard Produk
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700 border border-gray-300">Sertifikat produk</th>
                  </tr>
                </thead>
                <tbody>
                  {productData.map((product, index) => (
                    <tr key={index} className="border-b border-gray-300 hover:bg-gray-50">
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.jenisProduk}</td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.tipe}</td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300 max-w-xs">
                        {product.spesifikasi}
                      </td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.kodeHS}</td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.merk}</td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.nilaiTKDN}</td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.terbilang}</td>
                      <td className="px-4 py-4 text-gray-700 border border-gray-300">{product.standardProduk}</td>
                      <td className="px-4 py-4 text-gray-700">{product.sertifikatProduk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Section */}
          <p className="text-lg text-gray-700 leading-relaxed pb-5">
            Telah mendapatkan sertifikat tkdn dengan nomor yang telah disahkan oleh Kementerian Perindustrian dan
            berlaku hingga Desember 2028.
          </p>
        </div>
      </div>
    </main>
  )
}
