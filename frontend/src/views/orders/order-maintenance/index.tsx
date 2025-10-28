import {
    Button,
    Card,
    CardHeader,
    Col,
    Container,
    Row,
} from "react-bootstrap";
import PageBreadcrumb from "../../../components/PageBreadcrumb";
import DataTable from "@/components/table/DataTable.tsx";
import {
    createColumnHelper,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    type SortingState,
    useReactTable,
    type Row as TableRow,
} from "@tanstack/react-table";
import { type OrderDetail } from "./data";
import { useCallback, useEffect, useState } from "react";
import { TbEdit, TbEye, TbTrash } from "react-icons/tb";
import OrderHeader from "./components/OrderHeader";
import { LuClipboardX, LuPlus } from "react-icons/lu";
import useOrder from "../../../hooks/useOrder";
import Loader from "../../../components/Loader";
import { OrderDetailModal } from "./components/OrderDetailModal";
import DeleteConfirmationModal from "../../../components/table/DeleteConfirmationModal";

const Index = () => {
    const columnHelper = createColumnHelper<OrderDetail>();
    const [sorting, setSorting] = useState<SortingState>([]);
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 8 });

    const [selectedRowIds, setSelectedRowIds] = useState<Record<string, boolean>>({});

    const {
        loading,
        customers,
        loadData,
        products,
        controlDetail,
        control,
        handleSubmit,
        handleSubmitDetail,
        setValue,
        setValueDetail,
        handleAddDetail,
        fields,
        remove,
        create,
        resetDetail,
        orderDetailFormSchema
    } = useOrder()

    useEffect(() => {
        loadData();
    }, [loadData]);

    // Estado del modal
    const [open, setOpen] = useState(false);
    const [modalMode, setModalMode] = useState<"create" | "view" | "edit">("create");
    const [selectedDetail, setSelectedDetail] = useState<OrderDetail | null>(null);

    const toggle = useCallback(() => {
        setOpen(!open);
    }, [open]);

    const openViewModal = (detail: OrderDetail, index: number) => {
        setSelectedDetail(detail);
        setEditIndex(index); 
        setModalMode("view");
        setOpen(true);
    };

    const openEditModal = (detail: OrderDetail, index: number) => {
        setSelectedDetail(detail);
        setEditIndex(index);
        setModalMode("edit");
        setOpen(true);
    };

    const openCreateModal = () => {
        setSelectedDetail(null);
        setModalMode("create");
        setOpen(true);
    };

    const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
    const [editIndex, setEditIndex] = useState<number | null>(null);

    const toggleDeleteModal = () => {
        setShowDeleteModal(!showDeleteModal);
    };

    const handleDelete = () => {
        const selectedIndexes = Object.keys(selectedRowIds).map((id) => parseInt(id));
        selectedIndexes.forEach((idx) => remove(idx)); 
        setSelectedRowIds({});
        setPagination({ ...pagination, pageIndex: 0 });
        setShowDeleteModal(false);
    };

    const columns = [
        columnHelper.accessor('description', { header: 'Descripción' }),
        columnHelper.accessor('quantity', { header: 'Cantidad' }),
        columnHelper.accessor('unitPrice', { header: 'Precio Unitario' }),
        columnHelper.accessor('subtotal', { header: 'Subtotal' }),
        {
            header: "Acciones",
            cell: ({ row }: { row: TableRow<OrderDetail> }) => (
                <div className="d-flex gap-1">
                    <Button 
                        variant="default" 
                        size="sm" 
                        className="btn-icon rounded-circle"
                        onClick={() => openViewModal(row.original, row.index)}
                    >
                        <TbEye className="fs-lg" />
                    </Button>
                    <Button 
                        variant="default" 
                        size="sm" 
                        className="btn-icon rounded-circle"
                        onClick={() => openEditModal(row.original, row.index)}
                    >
                        <TbEdit className="fs-lg" />
                    </Button>
                    <Button
                        variant="default"
                        size="sm"
                        className="btn-icon rounded-circle"
                        onClick={() => remove(row.index)}
                    >
                        <TbTrash className="fs-lg" />
                    </Button>
                </div>
            ),
        },
    ];

    const table = useReactTable({
        data: fields, 
        columns,
        state: { sorting, pagination, rowSelection: selectedRowIds },
        onSortingChange: setSorting,
        onPaginationChange: setPagination,
        onRowSelectionChange: setSelectedRowIds,
        getCoreRowModel: getCoreRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        globalFilterFn: "includesString",
        enableColumnFilters: true,
        enableRowSelection: true,
    });

    return (
        <>
            <Container fluid>
                <PageBreadcrumb title="Registrar Órden" subtitle="Órdenes" />
                <Row>
                    <Col xxl={12}>
                        <Row>
                            <Col xxl={12}>
                                <OrderHeader
                                    customers={customers}
                                    control={control}
                                    handleSubmit={handleSubmit}
                                    setValue={setValue}
                                />
                            </Col>
                        </Row>
                    </Col>
                    <Col cols={12}>
                        <Card>
                            <CardHeader className="border-light justify-content-between">
                                <div className="d-flex gap-1">
                                    <Button variant="success" className="ms-1" onClick={openCreateModal}>
                                        <LuPlus className="fs-sm me-2" /> Agregar Producto
                                    </Button>
                                </div>
                            </CardHeader>
                            <DataTable<OrderDetail>
                                table={table}
                                emptyMessage="Sin registros"
                            />
                        </Card>
                    </Col>
                    <div className="mt-2 mb-4 d-flex gap-2 justify-content-center">
                        <Button variant="link" className="text-danger fw-semibold">
                            <LuClipboardX className="fs-sm me-2" /> Descartar
                        </Button>
                        <Button disabled={loading} variant="success" onClick={create}>
                            <LuPlus className="fs-sm me-2" /> Crear
                        </Button>
                    </div>
                </Row>
            </Container>
            {loading && <Loader height="100vh" />}
            <OrderDetailModal
                open={open}
                toggle={toggle}
                onAdd={handleAddDetail}
                products={products}
                control={controlDetail}
                handleSubmit={handleSubmitDetail}
                setValue={setValueDetail}
                reset={resetDetail}
                detail={selectedDetail ?? undefined}
                mode={modalMode}
                index={editIndex ?? undefined}
            />
            <DeleteConfirmationModal
                show={showDeleteModal}
                onHide={toggleDeleteModal}
                onConfirm={handleDelete}
                selectedCount={Object.keys(selectedRowIds).length}
                itemName="orders"
            />
        </>
    );
};

export default Index;

