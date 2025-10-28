import { yupResolver } from '@hookform/resolvers/yup'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate, useSearchParams } from 'react-router-dom'
import * as yup from 'yup'

import { useAuthContext } from '@/context/useAuthContext'
import httpClient from '@/helpers/httpClient'

const useLogin = () => {
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const { saveSession } = useAuthContext()
    const [searchParams] = useSearchParams()

    const loginFormSchema = yup.object({
        email: yup.string().email('Ingrese un correo válido.').required('Ingrese un correo válido.'),
        password: yup.string().required('Ingrese la contraseña'),
    })

    const { control, handleSubmit, setError } = useForm({
        resolver: yupResolver(loginFormSchema),
        defaultValues: {
            email: '',
            password: '',
        }
    })

    type LoginFormFields = yup.InferType<typeof loginFormSchema>

    const redirectUser = () => {
        const redirectLink = searchParams.get('redirectTo')
        if (redirectLink) navigate(redirectLink)
        else navigate('/orders')
    }

    const login = handleSubmit(async (values: LoginFormFields) => {
        setLoading(true);
        try {
            const res = await httpClient.post('/users/login', values)
            if (res.data) {
                saveSession(res.data)
                redirectUser()
            }
        } catch (e: any) {
            if (e.response?.data) {
                const apiError = e.response.data

                setError("root", {
                    type: "server",
                    message: apiError.detail || "Ocurrió un error inesperado"
                })

                if (apiError.title === "Users.NotFoundByEmail") {
                    setError("email", {
                        type: "server",
                        message: "No existe una cuenta con este correo"
                    })
                }

                if (apiError.title === "Users.InvalidPassword") {
                    setError("password", {
                        type: "server",
                        message: "La contraseña es incorrecta"
                    })
                }
            }
        } finally {
            setLoading(false)
        }
    })

    return { loading, login, control }
}

export default useLogin