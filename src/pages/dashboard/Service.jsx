import { useEffect, useState } from "react";
import { getServices } from "../../services/serviceApi";

function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch Services API
  const fetchServices = async () => {
    try {
      setLoading(true);
      setError("");

      const result = await getServices();

      // Support common Laravel response formats
      const serviceList = Array.isArray(result)
        ? result
        : result?.data ?? [];

      setServices(serviceList);
    } catch (err) {
      console.error("Fetch Services Error:", err);
      setError(err.message || "Failed to fetch services.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return (
    <div className="min-h-screen space-y-6 bg-[#f7f7f7] p-3 sm:p-5 lg:p-6 text-stone-900">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-stone-900">
            Services
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-stone-500">
            Manage your salon services
          </p>
        </div>

        <button
          type="button"
          className="w-full sm:w-auto rounded-[10px] bg-[#855A33] px-4 py-2.5 text-xs sm:text-sm font-medium text-white transition hover:bg-[#704927]"
        >
          + Add Service
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="rounded-[12px] border border-gray-200 bg-white p-6 text-center text-xs sm:text-sm text-stone-500">
          Loading services...
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-[12px] border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-700">
          <span>{error}</span>
          <button
            type="button"
            onClick={fetchServices}
            className="w-fit rounded-lg border border-rose-300 bg-white px-3.5 py-2 text-xs sm:text-sm font-medium text-rose-700 transition hover:bg-rose-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Services Table Section */}
      {!loading && !error && (
        <div className="w-full overflow-hidden rounded-[12px] border border-gray-200 bg-white">
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-xs sm:text-sm text-stone-700">
              <thead>
                <tr className="border-b border-gray-200 bg-[#F5EDE5]/60 text-xs font-semibold uppercase tracking-wider text-stone-600">
                  <th className="px-5 py-4">#</th>
                  <th className="px-5 py-4">Service Name</th>
                  <th className="px-5 py-4">Duration</th>
                  <th className="px-5 py-4 text-right">Price</th>
                  <th className="px-5 py-4 text-center">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {services.length > 0 ? (
                  services.map((service, index) => (
                    <tr
                      key={service.id ?? index}
                      className="transition-colors hover:bg-[#FAF7F5]"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-medium text-stone-500">
                        {index + 1}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-stone-900">
                        {service.name ??
                          service.service_name ??
                          "N/A"}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-stone-600">
                        {service.duration ??
                          service.duration_minutes ??
                          "N/A"}{" "}
                        min
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-right font-semibold text-stone-900">
                        ${Number(service.price ?? 0).toFixed(2)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-center">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-[#855A33] transition hover:bg-[#F5EDE5]"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs sm:text-sm font-medium text-rose-700 transition hover:bg-rose-100"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-5 py-10 text-center text-xs sm:text-sm text-stone-500"
                    >
                      No services found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default Services;