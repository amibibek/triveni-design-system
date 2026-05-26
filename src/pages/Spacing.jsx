// Spacing.jsx
import React, { useState } from "react";
import { Copy } from "lucide-react";

export default function Spacing() {
  const [copied, setCopied] = useState("");

  const spacingTokens = [
    { token: "$spacing-01", rem: "0.125rem", px: "2px", size: 2 },
    { token: "$spacing-02", rem: "0.25rem", px: "4px", size: 4 },
    { token: "$spacing-03", rem: "0.5rem", px: "8px", size: 8 },
    { token: "$spacing-04", rem: "0.75rem", px: "12px", size: 12 },
    { token: "$spacing-05", rem: "1rem", px: "16px", size: 16 },
    { token: "$spacing-06", rem: "1.5rem", px: "24px", size: 24 },
    { token: "$spacing-07", rem: "2rem", px: "32px", size: 32 },
    { token: "$spacing-08", rem: "2.5rem", px: "40px", size: 40 },
    { token: "$spacing-09", rem: "3rem", px: "48px", size: 48 },
    { token: "$spacing-10", rem: "4rem", px: "64px", size: 64 },
    { token: "$spacing-11", rem: "5rem", px: "80px", size: 80 },
    { token: "$spacing-12", rem: "6rem", px: "96px", size: 96 },
    { token: "$spacing-13", rem: "10rem", px: "160px", size: 160 },
  ];

  const handleCopy = async (token) => {
    await navigator.clipboard.writeText(token);

    setCopied(token);

    setTimeout(() => {
      setCopied("");
    }, 1500);
  };

  return (
    <div className="p-10 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Spacing</h1>

        <p className="text-gray-500 max-w-2xl">
          Spacing tokens help maintain consistent layout rhythm, alignment, and
          visual hierarchy across the application.
        </p>
      </div>

      <hr className="border-pallet-gray-20 mb-10" />

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg bg-white ">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold">
                Token
              </th>

              <th className="text-left px-6 py-4 text-sm font-semibold">rem</th>

              <th className="text-left px-6 py-4 text-sm font-semibold">px</th>

              <th className="text-left px-6 py-4 text-sm font-semibold">
                Example
              </th>

              <th className="text-right px-6 py-4 text-sm font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {spacingTokens.map((space) => (
              <tr
                key={space.token}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                {/* Token */}
                <td className="px-6 py-5">
                  <code className="text-sm font-medium">
                    {copied === space.token ? "Copied!" : space.token}
                  </code>
                </td>

                {/* rem */}
                <td className="px-6 py-5 text-sm text-gray-600">{space.rem}</td>

                {/* px */}
                <td className="px-6 py-5 text-sm text-gray-600">{space.px}</td>

                {/* Example */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <div
                      className="bg-black rounded-sm"
                      style={{
                        width: `${space.size}px`,
                        height: "16px",
                      }}
                    />

                    <span className="text-xs text-gray-500">
                      {space.size}px
                    </span>
                  </div>
                </td>

                {/* Copy */}
                <td className="px-6 py-5 text-right">
                  <button
                    onClick={() => handleCopy(space.token)}
                    className="w-9 h-9 border border-gray-200 rounded flex items-center justify-center hover:bg-gray-100 transition"
                  >
                    <Copy size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
