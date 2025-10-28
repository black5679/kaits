import { useEffect } from "react";
import { Button, Form, Modal, ModalBody, ModalFooter, ModalHeader, ModalTitle } from "react-bootstrap";
import Select, { type SingleValue } from "react-select";
import { type ProductsType } from "../../../../types/product";
import { type Control, Controller, type UseFormHandleSubmit, type UseFormReset, type UseFormSetValue, useWatch } from "react-hook-form";
import { type OrderDetail } from "../data";
import { type OrderDetailFormFields } from "../../../../hooks/useOrder";

export type OrderDetailModalProps = {
    open: boolean;
    toggle: () => void;
    onAdd: (detail: OrderDetail, mode?: "create" | "view" | "edit", index?: number) => void;
    products: ProductsType[];
    control: Control<OrderDetailFormFields>
    handleSubmit: UseFormHandleSubmit<OrderDetailFormFields>
    setValue: UseFormSetValue<OrderDetailFormFields>
    reset: UseFormReset<OrderDetailFormFields>
    detail?: OrderDetail;
    mode?: "create" | "view" | "edit";
    index?: number;
};

export const OrderDetailModal = (props: OrderDetailModalProps) => {
    const { control, handleSubmit, products, toggle, onAdd, reset, detail, mode = "create" } = props;

    const quantity = useWatch({ control, name: "quantity" });
    const unitPrice = useWatch({ control, name: "unitPrice" });

    // Cargar datos cuando llega un detail
    useEffect(() => {
        if (detail) {
            reset?.(detail);
        } else {
            reset?.({
                productId: "",
                description: "",
                quantity: 1,
                unitPrice: 0,
                subtotal: 0,
            });
        }
    }, [detail, reset]);

    const submit = (data: any) => {
        const detail = {
            ...data,
            subtotal: data.quantity * data.unitPrice,
        };

        if (props.mode === "edit" && props.index !== undefined) {
            onAdd(detail, "edit", props.index);
        } else {
            onAdd(detail, "create");
        }

        toggle();
        reset?.();
    };

    const disabled = mode === "view";

    return (
        <Modal show={props.open} onHide={toggle}>
            <ModalHeader closeButton>
                <ModalTitle as="h4">
                    {mode === "create" && "Agregar Producto"}
                    {mode === "edit" && "Editar Producto"}
                    {mode === "view" && "Detalle del Producto"}
                </ModalTitle>
            </ModalHeader>

            <Form onSubmit={handleSubmit(submit)}>
                <ModalBody>
                    {/* Producto */}
                    <Controller
                        name="productId"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Form.Group className="mb-3">
                                <Form.Label>Producto</Form.Label>
                                <Select
                                    className="react-select"
                                    classNamePrefix="react-select"
                                    placeholder="Selecciona un producto"
                                    isDisabled={disabled || mode === "edit"}
                                    options={products.map((x) => ({
                                        value: x.id,
                                        label: x.description,
                                    }))}
                                    value={
                                        products.find((p) => p.id === field.value)
                                            ? {
                                                value: field.value,
                                                label: products.find((p) => p.id === field.value)?.description ?? "",
                                            }
                                            : null
                                    }
                                    onChange={(option: SingleValue<{ value: string; label: string }>) => {
                                        field.onChange(option?.value ?? "");
                                        const product = products.find((x) => x.id === option?.value);
                                        props.setValue("unitPrice", product?.unitPrice ?? 0);
                                        props.setValue("description", option?.label ?? "");
                                    }}
                                />
                                {fieldState.error && <p className="text-danger">{fieldState.error.message}</p>}
                            </Form.Group>
                        )}
                    />

                    {/* Cantidad */}
                    <Controller
                        name="quantity"
                        control={control}
                        render={({ field, fieldState }) => (
                            <Form.Group>
                                <Form.Label>Cantidad</Form.Label>
                                <Form.Control
                                    type="number"
                                    min={1}
                                    {...field}
                                    disabled={disabled}
                                    value={field.value ?? 1}
                                />
                                {fieldState.error && <p className="text-danger">{fieldState.error.message}</p>}
                            </Form.Group>
                        )}
                    />

                    {/* Precio unitario */}
                    <Controller
                        name="unitPrice"
                        control={control}
                        render={({ field }) => (
                            <Form.Group>
                                <Form.Label>Precio Unitario</Form.Label>
                                <Form.Control
                                    type="number"
                                    disabled
                                    {...field}
                                    value={field.value ?? 0}
                                />
                            </Form.Group>
                        )}
                    />

                    {/* Subtotal */}
                    <Form.Group>
                        <Form.Label>Subtotal</Form.Label>
                        <Form.Control
                            type="number"
                            disabled
                            value={(quantity ?? 0) * (unitPrice ?? 0)}
                        />
                    </Form.Group>
                </ModalBody>

                <ModalFooter>
                    <Button variant="light" onClick={toggle}>
                        {mode === "view" ? "Cerrar" : "Cancelar"}
                    </Button>
                    {mode !== "view" && (
                        <Button variant="primary" type="submit">
                            {mode === "create" ? "Agregar" : "Guardar"}
                        </Button>
                    )}
                </ModalFooter>
            </Form>
        </Modal>
    );
};

