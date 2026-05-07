import React from "react";

export function HomePageSkeleton() {
  return (
    <div className="w-full animate-pulse bg-surface min-h-screen">
      {/* Hero Skeleton */}
      <div className="w-full h-[100vh] bg-slate-200 dark:bg-slate-800 flex items-center justify-center relative">
        <div className="absolute bottom-20 left-10 md:left-20 flex flex-col gap-4">
          <div className="w-64 h-10 bg-slate-300 dark:bg-slate-700 rounded-lg"></div>
          <div className="w-96 h-6 bg-slate-300 dark:bg-slate-700 rounded-lg"></div>
          <div className="w-32 h-12 bg-slate-300 dark:bg-slate-700 rounded-full mt-4"></div>
        </div>
      </div>

      {/* About Skeleton */}
      <div className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="w-40 h-8 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
          <div className="w-full h-32 bg-slate-200 dark:bg-slate-800 rounded-lg"></div>
        </div>
        <div className="w-full aspect-[4/3] bg-slate-200 dark:bg-slate-800 rounded-2xl"></div>
      </div>

      {/* Programs Skeleton */}
      <div className="w-full py-20 bg-slate-50 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-6 text-center mb-10">
          <div className="w-40 h-10 bg-slate-200 dark:bg-slate-800 rounded-lg mx-auto"></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="w-full h-80 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="w-full h-80 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
          <div className="w-full h-80 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
        </div>
      </div>
    </div>
  );
}
