// Buttons.jsx
import React, { useState } from "react";
import { Copy } from "lucide-react";

export default function Buttons() {
  const [copied, setCopied] = useState("");

  const buttonTokens = [
    {
      token: "$button-primary",
      label: "Primary Button",
      className: "bg-pallet-blue-100 hover:bg-pallet-blue-90 text-white",
    },
    {
      token: "$button-secondary",
      label: "Secondary Button",
      className:
        "border border-pallet-blue-100 bg-white hover:bg-pallet-gray-10 text-pallet-blue-100",
    },
    {
      token: "$button-warning",
      label: "Warning Button",
      className: "bg-pallet-orange hover:opacity-90 text-white",
    },
    {
      token: "$button-danger",
      label: "Danger Button",
      className: "bg-pallet-red hover:opacity-90 text-white",
    },
    {
      token: "$button-success",
      label: "Success Button",
      className: "bg-pallet-green hover:opacity-90 text-white",
    },
    {
      token: "$button-ghost",
      label: "Ghost Button",
      className: "bg-transparent hover:bg-pallet-gray-10 text-pallet-gray-100",
    },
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
        <h1 className="text-4xl font-bold mb-2">Buttons</h1>

        <p className="text-gray-500 max-w-2xl">
          Buttons communicate actions users can take throughout the application.
          The button system maintains consistency, hierarchy, and usability
          across the interface.
        </p>
      </div>

      <hr className="border-pallet-gray-20 mb-10" />

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-xs bg-white">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-6 py-4 text-sm font-semibold">
                Token
              </th>

              <th className="text-left px-6 py-4 text-sm font-semibold">
                Type
              </th>

              <th className="text-left px-6 py-4 text-sm font-semibold">
                Preview
              </th>

              <th className="text-right px-6 py-4 text-sm font-semibold">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {buttonTokens.map((button) => (
              <tr
                key={button.token}
                className="border-b border-gray-100 hover:bg-gray-50 transition"
              >
                {/* Token */}
                <td className="px-6 py-5">
                  <code className="text-sm font-medium">
                    {copied === button.token ? "Copied!" : button.token}
                  </code>
                </td>

                {/* Type */}
                <td className="px-6 py-5 text-sm text-gray-600">
                  {button.label}
                </td>

                {/* Preview */}
                <td className="px-6 py-5">
                  <button
                    className={`h-9 px-4 rounded-sm text-sm font-small transition-all duration-200 ${button.className}`}
                  >
                    {button.label}
                  </button>
                </td>

                {/* Copy */}
                <td className="px-6 py-5 text-right">
                  <button
                    onClick={() => handleCopy(button.token)}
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

      {/* Sizes */}
      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Button Sizes</h2>

        <div className="flex flex-wrap items-center gap-5">
          <button className="h-9 px-4 rounded-sm bg-pallet-blue-100 text-white text-xs font-medium">
            Small
          </button>

          <button className="h-11 px-5 rounded-sm bg-pallet-blue-100 text-white text-sm font-medium">
            Medium
          </button>

          <button className="h-14 px-7 rounded-sm bg-pallet-blue-100 text-white text-base font-medium">
            Large
          </button>
        </div>
      </div>

      {/* States */}
      <div className="mt-14">
        <h2 className="text-2xl font-semibold mb-6">Button States</h2>

        <div className="flex flex-wrap items-center gap-5">
          <button className="h-11 px-5 rounded-sm bg-pallet-blue-100 text-white text-sm font-medium">
            Default
          </button>

          <button className="h-11 px-5 rounded-sm bg-pallet-blue-90 text-white text-sm font-medium">
            Hover
          </button>

          <button className="h-11 px-5 rounded-sm bg-pallet-blue-100 text-white text-sm font-medium ring-4 ring-pallet-blue-20">
            Focus
          </button>

          <button
            disabled
            className="h-11 px-5 rounded-sm bg-pallet-gray-30 text-pallet-gray-50 text-sm font-medium cursor-not-allowed"
          >
            Disabled
          </button>
        </div>
      </div>
    </div>
  );
}
