import type { LoaderFunctionArgs } from "react-router-dom";
import { useLoaderData, useSearchParams, Form } from "react-router-dom";

type Province = { id: number; name: string };
type Regency = { id: number; name: string; province_id: number };
type District = { id: number; name: string; regency_id: number };

type LoaderData = {
  provinces: Province[];
  regencies: Regency[];
  districts: District[];
};

export async function loader({ request: _request }: LoaderFunctionArgs) {
  const res = await fetch("/data/indonesia_regions.json");
  const data = await res.json();
  return data;
}

export default function RegionsPage() {
  const { provinces, regencies, districts } = useLoaderData() as LoaderData;

  const [searchParams, setSearchParams] = useSearchParams();

  const provinceId = searchParams.get("province");
  const regencyId = searchParams.get("regency");
  const districtId = searchParams.get("district");

  const filteredRegencies = provinceId
    ? regencies.filter((r) => r.province_id === Number(provinceId))
    : [];

  const filteredDistricts = regencyId
    ? districts.filter((d) => d.regency_id === Number(regencyId))
    : [];

  const selectedProvince = provinces.find((p) => p.id === Number(provinceId));
  const selectedRegency = regencies.find((r) => r.id === Number(regencyId));
  const selectedDistrict = districts.find((d) => d.id === Number(districtId));

  const handleReset = () => {
    setSearchParams({});
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-80 p-6 border-r border-gray-200 space-y-6">
        <h2 className="text-sm font-semibold text-gray-500 uppercase">
          Filter Wilayah
        </h2>

        <Form method="get" className="space-y-4">
          {/* Province */}
          <div>
            <label className="block text-sm mb-1 text-gray-500 font-semibold uppercase">
              Provinsi
            </label>
            <select
              name="province"
              className="w-full border rounded-xl font-semibold border-gray-400 p-3"
              defaultValue={provinceId || ""}
              onChange={(e) => {
                setSearchParams({
                  province: e.target.value,
                });
              }}
            >
              <option value="">Pilih Provinsi</option>
              {provinces.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          {/* Regency */}
          <div>
            <label className="block text-sm mb-1 text-gray-500 font-semibold uppercase">
              Kota/Kabupaten
            </label>
            <select
              name="regency"
              className="w-full border rounded-xl font-semibold border-gray-400 p-3"
              disabled={!provinceId}
              defaultValue={regencyId || ""}
              onChange={(e) => {
                setSearchParams({
                  province: provinceId || "",
                  regency: e.target.value,
                });
              }}
            >
              <option value="">Pilih Kota/Kabupaten</option>
              {filteredRegencies.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          {/* District */}
          <div>
            <label className="block text-sm mb-1 text-gray-500 font-semibold uppercase">
              Kecamatan
            </label>
            <select
              name="district"
              className="w-full border rounded-xl font-semibold border-gray-400 p-3"
              disabled={!regencyId}
              defaultValue={districtId || ""}
              onChange={(e) => {
                setSearchParams({
                  province: provinceId || "",
                  regency: regencyId || "",
                  district: e.target.value,
                });
              }}
            >
              <option value="">Pilih Kecamatan</option>
              {filteredDistricts.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="w-full mt-10 border-2 bg-blue-50 border-blue-600 text-gray-600 uppercase text-sm font-semibold rounded-lg py-2"
          >
            Reset
          </button>
        </Form>
      </aside>

      {/* Content */}
      <div className="flex-1">
        {/* Breadcrumb */}
        <nav className="breadcrumb text-sm text-gray-400 mb-10 p-10 border-b border-gray-200 bg-white font-semibold">
          Indonesia
          {selectedProvince && ` > ${selectedProvince.name}`}
          {selectedRegency && ` > ${selectedRegency.name}`}
          {selectedDistrict && ` > ${selectedDistrict.name}`}
        </nav>

        {/* Main */}
        <div className="flex items-center justify-center p-10">
          <main className="space-y-16 text-center max-w-4xl w-full">
            <section>
              <h3 className="text-xs tracking-widest text-blue-500">
                PROVINSI
              </h3>
              <h1 className="text-5xl font-bold">
                {selectedProvince?.name || "-"}
              </h1>
            </section>

            <section>
              <h3 className="text-xs tracking-widest text-blue-500">
                KOTA / KABUPATEN
              </h3>
              <h1 className="text-5xl font-bold">
                {selectedRegency?.name || "-"}
              </h1>
            </section>

            <section>
              <h3 className="text-xs tracking-widest text-blue-500">
                KECAMATAN
              </h3>
              <h1 className="text-5xl font-bold">
                {selectedDistrict?.name || "-"}
              </h1>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}
