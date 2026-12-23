interface SalePaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function SalePagination({
  currentPage,
  totalPages,
  onPageChange,
}: SalePaginationProps) {

  const getPages = (): (number | string)[] => {
    if (totalPages <= 5) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 4, "...", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [
        1,
        "...",
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages,
      ];
    }

    return [
      1,
      "...",
      currentPage - 1,
      currentPage,
      currentPage + 1,
      "...",
      totalPages,
    ];
  };

  if (totalPages <= 1) return null;

  return (
    <nav
      dir="rtl"
      aria-label="صفحه‌بندی محصولات"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      {/* Previous */}
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="
          rounded-lg border border-[#14568F]
          px-4 py-2 text-sm text-[#14568F]
          transition-colors hover:bg-[#14568F]
          hover:text-white
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        قبلی
      </button>

      {/* Page Numbers */}
      {getPages().map((page, index) => (
        page === "..." ? (
          <span
            key={`dots-${index}`}
            className="px-2 text-gray-400"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            aria-current={
              currentPage === page ? "page" : undefined
            }
            onClick={() => onPageChange(Number(page))}
            className={`
              flex size-10 items-center justify-center
              rounded-lg border text-sm font-medium
              transition-colors
              ${
                currentPage === page
                  ? "border-[#14568F] bg-[#14568F] text-white"
                  : "border-gray-200 text-gray-600 hover:border-[#14568F] hover:text-[#14568F]"
              }
            `}
          >
            {Number(page).toLocaleString("fa-IR")}
          </button>
        )
      ))}

      {/* Next */}
      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="
          rounded-lg border border-[#14568F]
          px-4 py-2 text-sm text-[#14568F]
          transition-colors hover:bg-[#14568F]
          hover:text-white
          disabled:cursor-not-allowed
          disabled:opacity-40
        "
      >
        بعدی
      </button>
    </nav>
  );
}