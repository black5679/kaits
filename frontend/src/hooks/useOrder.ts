import { useCallback, useEffect, useState } from "react"
import httpClient from "../helpers/httpClient"
import { useFieldArray, useForm, useWatch } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from 'yup'
import { useNavigate } from "react-router-dom"
import { type CustomersType } from "../types/customer"
import { type ProductsType } from "../types/product"
import { type OrdersType } from "../types/order"


// esquema del detalle individual (modal)
export const orderDetailFormSchema = yup.object({
    productId: yup.string().required('Se requiere un producto'),
    description: yup.string().required('Se requiere una descripción'),
    quantity: yup.number().required("La cantidad es requerida").integer("La cantidad debe ser entera").min(1),
    unitPrice: yup.number().required("El precio es requerido").min(0),
    subtotal: yup.number().required("El subtotal es requerido").min(0),
})

export type OrderDetailFormFields = yup.InferType<typeof orderDetailFormSchema>;

const useOrder = () => {
    const [orders, setOrders] = useState<OrdersType[]>([])
    const [customers, setCustomers] = useState<CustomersType[]>([])
    const [products, setProducts] = useState<ProductsType[]>([])
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    // esquema de la orden completa
    const orderFormSchema = yup.object({
        customerId: yup.string().required('Se requiere un cliente'),
        details: yup.array().of(
            yup.object({
                productId: yup.string().required("Se requiere un producto"),
                description: yup.string().required("La descripción es obligatoria"),
                quantity: yup.number().min(1, "Debe ser al menos 1").required("Se requiere una cantidad"),
                unitPrice: yup.number().min(0, "Debe ser mayor o igual a 0").required("Se requiere un precio"),
                subtotal: yup.number().min(0).required(),
            })
        ).min(1, "Debes agregar al menos un detalle"),
        total: yup.number().min(0).required("El total es requerido"),
    })

    const { control, handleSubmit, setValue, getValues } = useForm({
        resolver: yupResolver(orderFormSchema),
        defaultValues: {
            customerId: '',
            total: 0,
            details: []
        }
    })

    // observa los detalles y recalcula el total SIEMPRE que cambien
    const watchedDetails = useWatch({ control, name: "details" })
    useEffect(() => {
        const safeDetails = Array.isArray(watchedDetails) ? watchedDetails : []
        const newTotal = safeDetails.reduce((acc, d: any) => acc + (Number(d?.subtotal) || 0), 0)
        setValue("total", newTotal, { shouldValidate: true, shouldDirty: true })
    }, [watchedDetails, setValue])

    const {
        control: controlDetail,
        handleSubmit: handleSubmitDetail,
        setValue: setValueDetail,
        reset: resetDetail
    } = useForm({
        resolver: yupResolver(orderDetailFormSchema),
        defaultValues: {
            productId: '',
            description: '',
            quantity: 1,     // mejor 1 que 0 para evitar subtotales en 0 por defecto
            unitPrice: 0,
            subtotal: 0
        }
    })

    const { fields, append, remove, update } = useFieldArray({
        control,
        name: "details",
    })

    // agrega un detalle
    const handleAddDetail = useCallback(
        (detail: any, mode?: "create" | "view" | "edit", index?: number) => {
            const currentDetails = getValues("details") ?? [];
            if (!mode){
                mode = "create";
            }
            if (mode === "create") {
                const alreadyExists = currentDetails.some(
                    (d: any) => d.productId === detail.productId
                );
                if (alreadyExists) {
                    alert("El producto ya fue agregado.");
                    return;
                }
                append(detail);
            } else if (mode === "edit" && typeof index === "number") {
                update(index, detail);
            }

            resetDetail();
        },
        [append, getValues, update, resetDetail]
    );

    type OrderFormFields = yup.InferType<typeof orderFormSchema>

    const redirectOrders = () => {
        navigate('/orders')
    }

    const create = handleSubmit(async (values: OrderFormFields) => {
        try {
            setLoading(true);
            const safeDetails = Array.isArray(values.details) ? values.details : []
            const ensuredTotal = safeDetails.reduce((acc, d: any) => acc + (Number(d?.subtotal) || 0), 0)
            const payload = { ...values, total: ensuredTotal }

            const res = await httpClient.post('/orders', payload)
            if (res.data) redirectOrders()
        } catch (e: any) {
            if (e.response?.data?.error) {
                control.setError('customerId', { type: "custom", message: e.response?.data?.error })
            }
        } finally {
            setLoading(false);
        }
    })

    const loadData = useCallback(async () => {
        setLoading(true);
        try {
            const [resCustomers, resProducts] = await Promise.all([
                httpClient.get("/customers"),
                httpClient.get("/products"),
            ])
            setCustomers(resCustomers.data)
            setProducts(resProducts.data)
        } catch (e: any) {
            console.error(e)
        } finally {
            setLoading(false);
        }
    }, [])

    const getOrders = useCallback(async () => {
        setLoading(true);
        try {
            const res = await httpClient.get("/orders");
            setOrders(res.data);
        } catch (e: any) {
            console.error(e)
        } finally {
            setLoading(false);
        }
    }, [])

    return {
        loading,
        customers,
        products,
        loadData,
        create,
        control,
        controlDetail,
        handleSubmit,
        handleSubmitDetail,
        setValue,
        setValueDetail,
        handleAddDetail,
        fields,
        remove,
        resetDetail,
        getOrders,
        orders,
        setOrders,
        orderDetailFormSchema
    }
}

export default useOrder


