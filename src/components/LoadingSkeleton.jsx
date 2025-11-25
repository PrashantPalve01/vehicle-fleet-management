import React from "react";

const LoadingSkeleton = ({ rows = 5 }) => {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="bg-white rounded-lg p-4 shadow-sm animate-fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          <div className="flex items-center justify-between">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-4">
                <div className="skeleton h-5 w-16 rounded" />

                <div className="skeleton h-6 w-32 rounded" />

                <div className="skeleton h-6 w-20 rounded-full" />
              </div>

              <div className="flex gap-6">
                <div className="skeleton h-4 w-24 rounded" />
                <div className="skeleton h-4 w-28 rounded" />
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="skeleton h-4 w-32 rounded" />
              <div className="skeleton h-9 w-20 rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export const TableLoadingSkeleton = ({ rows = 5 }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden">
      <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex gap-8">
            <div className="skeleton h-4 w-20 rounded" />
            <div className="skeleton h-4 w-28 rounded" />
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-4 w-32 rounded" />
            <div className="skeleton h-4 w-24 rounded" />
          </div>
          <div className="skeleton h-4 w-16 rounded" />
        </div>
      </div>

      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="px-6 py-4 border-b border-gray-100 last:border-b-0"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <div className="flex items-center justify-between">
            <div className="flex gap-8 flex-1">
              <div className="skeleton h-4 w-16 rounded" />
              <div className="skeleton h-4 w-32 rounded" />
              <div className="skeleton h-4 w-20 rounded-full" />
              <div className="skeleton h-4 w-28 rounded" />
              <div className="skeleton h-4 w-24 rounded" />
            </div>
            <div className="skeleton h-8 w-16 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
