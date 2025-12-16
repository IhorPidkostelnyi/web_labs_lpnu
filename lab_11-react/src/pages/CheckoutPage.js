import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import FormError from '../components/FormError'; 

const CheckoutPage = () => {
  const navigate = useNavigate();
  const cartItems = useSelector(state => state.cartItems);
  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const validationSchema = Yup.object({
    firstName: Yup.string()
      .max(15, 'Має бути 15 символів або менше')
      .required("Ім'я є обов'язковим"),
    lastName: Yup.string()
      .max(20, 'Має бути 20 символів або менше')
      .required("Прізвище є обов'язковим"),
    email: Yup.string()
      .email('Некоректна email адреса')
      .required("Email є обов'язковим"),
    phone: Yup.string()
      .matches(/^[0-9]{10,12}$/, "Номер телефону має містити тільки цифри (10-12 цифр)") 
      .required("Телефон є обов'язковим"),
    address: Yup.string()
      .min(10, 'Адреса занадто коротка')
      .required("Адреса доставки є обов'язковою"),
  });

  const formik = useFormik({
    initialValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log('Дані форми:', values);
      console.log('Товари:', cartItems);
      navigate('/success'); 
    },
  });

  if (cartItems.length === 0) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Ваш кошик порожній</div>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Оформлення замовлення</h1>
      
      <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '5px' }}>
        <h3>Сума до сплати: ${totalPrice}</h3>
      </div>

      <form onSubmit={formik.handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        <div className="form-group">
          <label htmlFor="firstName" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Ім'я</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.firstName}
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {formik.touched.firstName && formik.errors.firstName ? (
            <FormError>{formik.errors.firstName}</FormError>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="lastName" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Прізвище</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.lastName}
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {formik.touched.lastName && formik.errors.lastName ? (
            <FormError>{formik.errors.lastName}</FormError>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
          <input
            id="email"
            name="email"
            type="email"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {formik.touched.email && formik.errors.email ? (
            <FormError>{formik.errors.email}</FormError>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="phone" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Телефон</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.phone}
            placeholder="380991234567"
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          {formik.touched.phone && formik.errors.phone ? (
            <FormError>{formik.errors.phone}</FormError>
          ) : null}
        </div>

        <div className="form-group">
          <label htmlFor="address" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Адреса доставки</label>
          <textarea
            id="address"
            name="address"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.address}
            rows="3"
            style={{ width: '100%', padding: '10px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
          />
          {formik.touched.address && formik.errors.address ? (
            <FormError>{formik.errors.address}</FormError>
          ) : null}
        </div>

        <button 
          type="submit" 
          style={{ 
            padding: '15px', 
            backgroundColor: '#28a745', 
            color: 'white', 
            fontSize: '18px', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            marginTop: '10px'
          }}
        >
          Підтвердити замовлення
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;