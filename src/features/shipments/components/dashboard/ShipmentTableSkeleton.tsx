const ShipmentTableSkeleton = () => {
  return (
    <div className="animate-pulse space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="h-28 rounded-xl bg-gray-200"
          />
        ))}
      </div>

      <div className="space-y-3 rounded-xl border p-5">
        <div className="h-6 w-40 rounded bg-gray-200" />

        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-12 rounded bg-gray-100"
          />
        ))}
      </div>
    </div>
  );
};

export default ShipmentTableSkeleton;