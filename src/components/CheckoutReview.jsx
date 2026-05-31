import React, { useState } from "react";

export default function CheckoutReview() {
  const [form, setForm] = useState({
    company: "",
    email: "",
    gst: "",
    pan: "",
    premise: "",
    street: "",
    state: "",
    city: "",
    country: "India",
    pin: "",
  });

  const [coupon, setCoupon] = useState("");
  const [selectedCoupon, setSelectedCoupon] = useState("WELCOME20");

  const states = ["Delhi", "Haryana", "Uttar Pradesh"];
  const cities = ["New Delhi", "Gurgaon", "Noida"];
  const coupons = [
    { code: "WELCOME20", desc: "20% off on your first month" },
    { code: "ANNUAL50", desc: "50% off on annual plans" },
  ];

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="bg-gray-100 min-h-screen p-6">
<header className="flex justify-between items-center bg-gray-900 text-white p-4 rounded-lg">
  <div className="flex items-center gap-4">
    <h1 className="text-lg font-bold">Check out - Review</h1>
    <div className="relative">
    </div>
  </div>

  <div className="flex items-center gap-3">
    <button className="bg-orange-500 px-4 py-2 rounded text-white hover:bg-orange-600">
      Upgrade
    </button>
    <button className="bg-blue-600 px-4 py-2 rounded text-white flex items-center gap-1 hover:bg-blue-700">
      <span>+</span> Create Campaign
    </button>

    <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center">
      <span className="text-white text-sm">👤</span>
    </div>

    <div className="flex flex-col justify-between w-6 h-6 cursor-pointer">
      <span className="block h-0.5 bg-white"></span>
      <span className="block h-0.5 bg-white"></span>
      <span className="block h-0.5 bg-white"></span>
    </div>
  </div>
</header>

      <div className="mt-4">
        <a href="#" className="text-blue-600 hover:underline flex items-center gap-1">
          ← Back to plans
        </a>
      </div>

      <main className="flex flex-col lg:flex-row gap-6 mt-6">
        <section className="bg-white rounded-xl shadow p-6 flex-1">
          <h2 className="text-xl font-semibold">Review your details</h2>
          <p className="text-gray-500 mb-4">Billing Information</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(form).map(([key, value]) => (
              <div key={key} className="flex flex-col">
                <label className="text-sm font-medium mb-1 capitalize">
                  {key}
                </label>
                {key === "state" ? (
                  <select
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    className="bg-gray-100 rounded px-3 py-2"
                  >
                    <option value="">Select State</option>
                    {states.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                ) : key === "city" ? (
                  <select
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    className="bg-gray-100 rounded px-3 py-2"
                  >
                    <option value="">Select City</option>
                    {cities.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type="text"
                    name={key}
                    value={value}
                    readOnly={key === "country"}
                    onChange={handleChange}
                    placeholder={
                      key === "company"
                        ? "Company Name"
                        : key === "email"
                        ? "Email"
                        : key === "gst"
                        ? "GST Number (Optional)"
                        : key === "pan"
                        ? "PAN Number (Optional)"
                        : key === "premise"
                        ? "Premise/House no."
                        : key === "street"
                        ? "Street"
                        : key === "pin"
                        ? "Pin Code"
                        : key === "country"
                        ? "India"
                        : ""
                    }
                    className="bg-gray-100 rounded px-3 py-2"
                  />
                )}
              </div>
            ))}
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button className="border px-4 py-2 rounded">Cancel</button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded">
              Save Details
            </button>
          </div>
        </section>

        <section className="bg-white rounded-xl shadow p-6 w-full lg:w-1/3">
          <h2 className="text-xl font-semibold">Order Summary</h2>

          <div className="mt-4 p-4 border rounded">
            <p className="text-lg font-bold">₹4,999/month</p>
            <p className="font-medium">Startup</p>
            <p className="text-gray-500">Includes 5,000 credits/mo.</p>
            <button className="border mt-3 px-4 py-2 rounded">
              Upgrade to Growth Plan
            </button>
          </div>

          <div className="mt-4 p-4 border rounded flex justify-between items-center">
            <span>Wallet Balance: ₹500.00</span>
            <button className="border px-3 py-1 rounded">Apply</button>
          </div>

          <div className="mt-4 p-4 border rounded">
            <h3 className="font-semibold mb-2">Apply Coupon</h3>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                placeholder="Enter coupon code"
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                className="flex-1 bg-gray-100 px-3 py-2 rounded"
              />
              <button className="border px-3 py-2 rounded">Apply</button>
            </div>
            {coupons.map((c) => (
              <label key={c.code} className="flex items-center gap-2 mb-2">
                <input
                  type="radio"
                  name="coupon"
                  value={c.code}
                  checked={selectedCoupon === c.code}
                  onChange={() => setSelectedCoupon(c.code)}
                />
                <span>
                  {c.code} - {c.desc}
                </span>
              </label>
            ))}
          </div>

          <div className="mt-4 p-4 border rounded">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹14,999.00</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (18% GST):</span>
              <span>₹1,079.64</span>
            </div>
            <hr className="my-2" />
            <div className="flex justify-between font-bold text-blue-600 text-lg">
              <span>Total due today:</span>
              <span>₹16,078.64</span>
            </div>
          </div>

          <button className="bg-blue-600 text-white w-full mt-4 py-3 rounded">
            Proceed to Payment
          </button>
        </section>
      </main>
    </div>
  );
}
