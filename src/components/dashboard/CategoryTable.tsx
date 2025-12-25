import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface CategoryData {
  category: string;
  total_amount: number; // ✅ SESUAI backend
}

interface CategoryTableProps {
  data: CategoryData[];
}

export default function CategoryTable({ data }: CategoryTableProps) {
  const sortedData = [...data].sort(
    (a, b) => b.total_amount - a.total_amount
  );

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
        Category Breakdown
      </h3>

      <Table>
        <TableHeader>
          <TableRow className="border-slate-200 dark:border-slate-800">
            <TableHead className="text-slate-500 dark:text-slate-400">
              Category
            </TableHead>
            <TableHead className="text-right text-slate-500 dark:text-slate-400">
              Total Amount
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {sortedData.map((item, index) => (
            <TableRow
              key={item.category}
              className={
                index % 2 === 0
                  ? "bg-slate-50 dark:bg-slate-800/50"
                  : "bg-transparent"
              }
            >
              <TableCell className="font-medium text-slate-900 dark:text-slate-100">
                {item.category}
              </TableCell>
              <TableCell className="text-right font-semibold text-slate-900 dark:text-slate-100">
                ${item.total_amount.toLocaleString()} {/* ✅ FIX */}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
