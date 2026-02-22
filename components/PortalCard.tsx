export default function PortalCard({ className = "" }) {
  return (
    <div
      className={`
        ${className}
        bg-[#C8C6F3]
        rounded-2xl
        px-4 py-3
        shadow-lg
        w-64
      `}
    >
      <div className="text-sm font-semibold text-gray-800">
        John Doe - Portal
      </div>

      <p className="text-xs mt-1 text-gray-700">
        Hey! Could you please review a document for me?
      </p>
    </div>
  );
}