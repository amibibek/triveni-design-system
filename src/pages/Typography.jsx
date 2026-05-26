// Typography.jsx
import React, { useState } from "react";
import { Copy } from "lucide-react";

export default function Typography() {
  const [copied, setCopied] = useState("");

  const fonts = [
    {
      name: "Roboto",
      family: "'Roboto', sans-serif",
      importCode: `font-family: 'Roboto', sans-serif;`,
      googleImport: `@import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');`,
    },
    {
      name: "Open Sans",
      family: "'Open Sans', sans-serif",
      importCode: `font-family: 'Open Sans', sans-serif;`,
      googleImport: `@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&display=swap');`,
    },
  ];

  const handleCopy = async (name, code) => {
    await navigator.clipboard.writeText(code);

    setCopied(name);

    setTimeout(() => {
      setCopied("");
    }, 1500);
  };

  return (
    <div className="p-10 max-w-7xl mx-auto space-y-10">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight mb-2 text-pallet-gray-100">
          Typography
        </h1>

        <p className="text-pallet-gray-600 max-w-2xl">
          Typography styles used across the application to maintain readability,
          hierarchy, and consistency.
        </p>
      </div>

      <hr className="border-pallet-gray-20" />

      {/* Typography Cards */}
      <div className="space-y-8">
        {fonts.map((font) => (
          <div
            key={font.name}
            className="border border-pallet-gray-20 rounded-sm bg-white p-6"
          >
            {/* Top Section */}
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <p className="text-xs uppercase tracking-wide text-pallet-gray-500 mb-2">
                  Font Family
                </p>

                <h2 className="text-3xl font-semibold text-pallet-gray-100">
                  {copied === font.name ? "Copied!" : font.name}
                </h2>
              </div>

              <button
                onClick={() =>
                  handleCopy(
                    font.name,
                    `${font.googleImport}\n\n${font.importCode}`,
                  )
                }
                className="w-10 h-10 rounded-sm border border-pallet-gray-20 flex items-center justify-center hover:bg-pallet-gray-10 transition"
                title="Copy code"
              >
                <Copy size={16} />
              </button>
            </div>

            {/* Preview */}
            <div className="space-y-3 mb-8" style={{ fontFamily: font.family }}>
              <h1 className="text-6xl leading-none">Aa</h1>

              <p className="text-xl">
                The quick brown fox jumps over the lazy dog.
              </p>

              <p className="text-sm text-pallet-gray-600">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ
              </p>

              <p className="text-sm text-pallet-gray-600">
                abcdefghijklmnopqrstuvwxyz
              </p>

              <p className="text-sm text-pallet-gray-600">
                1234567890 !@#$%^&*()
              </p>
            </div>

            {/* Code */}
            <div className="border border-pallet-gray-20 rounded-sm bg-pallet-gray-10 p-4 overflow-auto mb-8">
              <pre className="text-xs text-pallet-gray-700 whitespace-pre-wrap">
                {`${font.googleImport}

${font.importCode}`}
              </pre>
            </div>

            {/* Weights + Scale */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Weights */}
              <div className="border border-pallet-gray-20 rounded-sm p-5">
                <h3 className="text-sm font-semibold text-pallet-gray-100 mb-5">
                  Weights
                </h3>

                <div className="space-y-4" style={{ fontFamily: font.family }}>
                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      Light / 300
                    </p>

                    <p className="text-2xl font-light">The quick brown fox</p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      Regular / 400
                    </p>

                    <p className="text-2xl font-normal">The quick brown fox</p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      Medium / 500
                    </p>

                    <p className="text-2xl font-medium">The quick brown fox</p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      Semi Bold / 600
                    </p>

                    <p className="text-2xl font-semibold">
                      The quick brown fox
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      Bold / 700
                    </p>

                    <p className="text-2xl font-bold">The quick brown fox</p>
                  </div>
                </div>
              </div>

              {/* Scale */}
              <div className="border border-pallet-gray-20 rounded-sm p-5">
                <h3 className="text-sm font-semibold text-pallet-gray-100 mb-5">
                  Scale
                </h3>

                <div className="space-y-4" style={{ fontFamily: font.family }}>
                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      48px / Display
                    </p>

                    <p className="text-5xl font-semibold">Aa</p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      32px / Heading
                    </p>

                    <p className="text-3xl font-semibold">Typography</p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      24px / Title
                    </p>

                    <p className="text-2xl font-medium">Design System</p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      16px / Body
                    </p>

                    <p className="text-base">
                      The quick brown fox jumps over the lazy dog.
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-pallet-gray-500 mb-1">
                      14px / Small
                    </p>

                    <p className="text-sm">Supporting helper text</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Italic + Usage */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Italic */}
              <div className="border border-pallet-gray-20 rounded-sm p-5">
                <h3 className="text-sm font-semibold text-pallet-gray-100 mb-5">
                  Italic
                </h3>

                <div className="space-y-4" style={{ fontFamily: font.family }}>
                  <p className="text-2xl italic">The quick brown fox</p>

                  <p className="text-sm text-pallet-gray-600">
                    Italics should be used sparingly for emphasis, annotations,
                    or visual distinction.
                  </p>
                </div>
              </div>

              {/* Correct Usage */}
              <div className="bg-[#F4F4F4] rounded-sm p-8 border-t-4 border-green-500 min-h-[260px] flex flex-col">
                <div className="mb-8 text-green-600 text-xl">✓</div>

                <p
                  className="text-[32px] leading-[42px] text-[#3D3D3D]"
                  style={{ fontFamily: font.family }}
                >
                  Neutral color
                  <br />
                  for text
                </p>
              </div>

              {/* Incorrect Usage */}
              <div className="bg-[#1F1F1F] rounded-sm p-8 border-t-4 border-red-500 min-h-[260px] flex flex-col">
                <div className="mb-8 text-red-500 text-xl">✕</div>

                <p
                  className="text-[32px] leading-[42px] text-[#B57CFF]"
                  style={{ fontFamily: font.family }}
                >
                  Color is not for
                  <br />
                  decoration
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
