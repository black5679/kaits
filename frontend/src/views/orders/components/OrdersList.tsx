import {
    type ColumnFiltersState,
    createColumnHelper,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    type SortingState,
    type Row as TableRow,
    type Table as TableType,
    useReactTable,
} from '@tanstack/react-table'

import { useNavigate } from "react-router";
import { useEffect, useState } from 'react'
import { Button, Card, CardFooter, CardHeader } from 'react-bootstrap'
import { LuPlus } from 'react-icons/lu'

import DataTable from '@/components/table/DataTable.tsx'
import DeleteConfirmationModal from '@/components/table/DeleteConfirmationModal.tsx'
import TablePagination from '@/components/table/TablePagination.tsx'
import { currency } from '@/helpers'
import useOrder from '../../../hooks/useOrder';

const columnHelper = createColumnHelper<OrderType>()

const OrdersList = () => {
    const { getOrders, orders } = useOrder();
    useEffect(() => {
        getOrders();
    }, [getOrders])

    useEffect(() => {
        setData(orders);
    }, [orders]);

    const columns = [
        {
            id: 'select',
            header: ({ table }: { table: TableType<OrderType> }) => (
                <input
                    type="checkbox"
                    className="form-check-input form-check-input-light fs-14"
                    checked={table.getIsAllRowsSelected()}
                    onChange={table.getToggleAllRowsSelectedHandler()}
                />
            ),
            cell: ({ row }: { row: TableRow<OrderType> }) => (
                <input
                    type="checkbox"
                    className="form-check-input form-check-input-light fs-14"
                    checked={row.getIsSelected()}
                    onChange={row.getToggleSelectedHandler()}
                />
            ),
            enableSorting: false,
            enableColumnFilter: false,
        },
        columnHelper.accessor('id', {
            header: 'ID'
        }),
        columnHelper.accessor('orderDate', {
            header: 'Fecha',
            cell: ({ row }) => {
                const date = new Date(row.original.orderDate);
                return (
                    <>
                        {date.toLocaleDateString('es-PE', {
                            year: 'numeric',
                            month: '2-digit',
                            day: '2-digit',
                        })}
                    </>
                );
            },
        }),
        columnHelper.accessor('customer', {
            header: 'Cliente'
        }),
        columnHelper.accessor('total', {
            header: 'Total',
            cell: ({ row }) => (
                <>
                    {currency}
                    {row.original.total}
                </>
            ),
        }),
    ]

    const [data, setData] = useState<OrderType[]>(() => [...orders])
    const [globalFilter, setGlobalFilter] = useState('')
    const [sorting, setSorting] = useState<SortingState>([])
    const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 8 })

    const [selectedRowIds, setSelectedRowIds] = useState<Record<string, boolean>>({})

    const table = useReactTable({
        data,
        columns,
        state: { sorting, globalFilter, columnFilters, pagination, rowSelection: selectedRowIds },
        onSortingChange: setSorting,
        onGlobalFilterChange: setGlobalFilter,
        onColumnFiltersChange: setColumnFilters,
        onPaginationChange: setPagination,
        onRowSelectionChange: setSelectedRowIds,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        globalFilterFn: 'includesString',
        enableColumnFilters: true,
        enableRowSelection: true
    })

    const pageIndex = table.getState().pagination.pageIndex
    const pageSize = table.getState().pagination.pageSize
    const totalItems = table.getFilteredRowModel().rows.length

    const start = pageIndex * pageSize + 1
    const end = Math.min(start + pageSize - 1, totalItems)

    const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)

    const toggleDeleteModal = () => {
        setShowDeleteModal(!showDeleteModal)
    }

    const handleDelete = () => {
        const selectedIds = new Set(Object.keys(selectedRowIds))
        setData((old) => old.filter((_, idx) => !selectedIds.has(idx.toString())))
        setSelectedRowIds({})
        setPagination({ ...pagination, pageIndex: 0 })
        setShowDeleteModal(false)
    }

    const navigate = useNavigate();

    const handleMaintenance = () => {
        navigate("/orders/maintenance");
    };

    return (
        <Card>
            <CardHeader className="border-light justify-content-between">
                <div className="d-flex gap-1">
                    <Button variant="success" className="ms-1" onClick={handleMaintenance}>
                        <LuPlus className="fs-sm me-2" /> Crear Órden
                    </Button>
                </div>
            </CardHeader>

            <DataTable<OrderType> table={table} emptyMessage="Sin registros" />

            {table.getRowModel().rows.length > 0 && (
                <CardFooter className="border-0">
                    <TablePagination
                        totalItems={totalItems}
                        start={start}
                        end={end}
                        itemsName="orders"
                        showInfo
                        previousPage={table.previousPage}
                        canPreviousPage={table.getCanPreviousPage()}
                        pageCount={table.getPageCount()}
                        pageIndex={table.getState().pagination.pageIndex}
                        setPageIndex={table.setPageIndex}
                        nextPage={table.nextPage}
                        canNextPage={table.getCanNextPage()}
                    />
                </CardFooter>
            )}

            <DeleteConfirmationModal
                show={showDeleteModal}
                onHide={toggleDeleteModal}
                onConfirm={handleDelete}
                selectedCount={Object.keys(selectedRowIds).length}
                itemName="orders"
            />
        </Card>
    )
}

export default OrdersList
