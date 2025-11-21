import React from 'react'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.REACT_APP_STRIPE_PUBLIC_KEY)

function CheckOut() {
    const handleCheckout = async ()=>{
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/create-checkout-session`,{
            method:"POST",
        })
        const { id } = await response.json()
        const stripe = await stripePromise
        await stripe.redirectToCheckout({sessionId:id})
    }
    return (
    <div>
        <button onClick={handleCheckout}>決済へ進む</button>
    </div>
    )
}

export default CheckOut
