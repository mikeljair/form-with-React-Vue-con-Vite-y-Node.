<template>
  <div class="container">
    <form @submit.prevent="handleSubmit(onSubmit)" class="form-card">
      <h1 class="form-title">Register User</h1>

      <div class="form-group">
        <label>DNI</label>
        <input v-model="values.dni"/>
        <span class="error">{{ errors.dni }}</span>
      </div>

      <div class="form-group">
        <label>First Name</label>
        <input v-model="values.firstName"/>
        <span class="error">{{ errors.firstName }}</span>
      </div>

      <div class="form-group">
        <label>Last Name</label>
        <input v-model="values.lastName"/>
        <span class="error">{{ errors.lastName }}</span>
      </div>

      <div class="form-group">
        <label>Birth Date</label>
        <input type="date" v-model="values.birthDate"/>
        <span class="error">{{ errors.birthDate }}</span>
      </div>

      <div class="form-group">
        <label>Gender</label>
        <div class="radio-group">
          <label><input type="radio" value="male" v-model="values.gender"/> Male</label>
          <label><input type="radio" value="female" v-model="values.gender"/> Female</label>
        </div>
        <span class="error">{{ errors.gender }}</span>
      </div>

      <div class="form-group">
        <label>City</label>
        <select v-model="values.city">
          <option value="">Select city</option>
          <option value="Quito">Quito</option>
          <option value="Guayaquil">Guayaquil</option>
          <option value="Cuenca">Cuenca</option>
        </select>
        <span class="error">{{ errors.city }}</span>
      </div>

      <button type="submit" class="submit-btn">Submit</button>
    </form>
  </div>
</template>

<script>
import { reactive } from 'vue'
import * as yup from 'yup'
import axios from 'axios'

export default {
  setup() {
    const API_URL = import.meta.env.VITE_API_URL

    const schema = yup.object({
      dni: yup.string().required('DNI is required'),
      firstName: yup.string().required('First name is required'),
      lastName: yup.string().required('Last name is required'),
      birthDate: yup.date().required('Birth date is required'),
      gender: yup.string().oneOf(['male', 'female']).required('Gender is required'),
      city: yup.string().required('City is required'),
    })

    const values = reactive({
      dni: '',
      firstName: '',
      lastName: '',
      birthDate: '',
      gender: '',
      city: ''
    })

    const errors = reactive({})

    const handleSubmit = async (callback) => {
      try {
        await schema.validate(values, { abortEarly: false })
        Object.keys(errors).forEach(k => delete errors[k])
        callback(values)
      } catch (err) {
        err.inner.forEach(e => errors[e.path] = e.message)
      }
    }

    const onSubmit = async (data) => {
      try {
        const payload = { ...data, birthDate: new Date(data.birthDate).toISOString() }

        const res = await axios.post(`${API_URL}/users`, payload)
        alert('User created successfully!')
        console.log(res.data)

        Object.keys(values).forEach(k => values[k] = '')
      } catch (err) {
        console.error(err.response?.data || err.message)
        alert('Error creating user')
      }
    }

    return { values, errors, handleSubmit, onSubmit }
  }
}
</script>

