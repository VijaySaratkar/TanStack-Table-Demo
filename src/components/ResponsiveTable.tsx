import React, { useMemo } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'
import './ResponsiveTable.css'

// Define the data type
interface TableData {
  id: number
  col1: string
  col2: string
  col3: string
  col4: string
  col5: string
  col6: string
  col7: string
  col8: string
  col9: string
  col10: string
}

// Sample data
const sampleData: TableData[] = Array.from({ length: 20 }, (_, index) => ({
  id: index + 1,
  col1: `Data ${index + 1}-1`,
  col2: `Data ${index + 1}-2`,
  col3: `Data ${index + 1}-3`,
  col4: `Data ${index + 1}-4`,
  col5: `Data ${index + 1}-5`,
  col6: `Data ${index + 1}-6`,
  col7: `Data ${index + 1}-7`,
  col8: `Data ${index + 1}-8`,
  col9: `Data ${index + 1}-9`,
  col10: `Data ${index + 1}-10`,
}))

const columnHelper = createColumnHelper<TableData>()

const ResponsiveTable: React.FC = () => {
  const columns = useMemo(
    () => [
      columnHelper.accessor('col1', {
        header: 'Column 1',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col2', {
        header: 'Column 2',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col3', {
        header: 'Column 3',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col4', {
        header: 'Column 4',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col5', {
        header: 'Column 5',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col6', {
        header: 'Column 6',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col7', {
        header: 'Column 7',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col8', {
        header: 'Column 8',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col9', {
        header: 'Column 9',
        cell: (info) => info.getValue(),
      }),
      columnHelper.accessor('col10', {
        header: 'Column 10',
        cell: (info) => info.getValue(),
      }),
    ],
    []
  )

  const table = useReactTable({
    data: sampleData,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="table-container">
      <div className="table-wrapper">
        <table className="responsive-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className={`col-${header.index + 1}`}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className={`col-${cell.column.id.replace('col', '')}`}>
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ResponsiveTable
