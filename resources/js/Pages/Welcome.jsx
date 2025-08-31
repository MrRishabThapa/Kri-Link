import LoginComponent from '@/Components/LoginComponent'
import Metrics from '@/Components/Metrics'
import FrontendLayout from '@/Layouts/FrontendLayout'
import { Head, router } from '@inertiajs/react'
import React from 'react'

import Herosecton from './Herosecton'
import OurFreatures from '@/Components/OurFreatures'
import OtherProducts from '@/Components/OtherProducts'

const Welcome = ({products}) => {

    return (
        <FrontendLayout>
            <Head >
                <title>Home</title>
                </Head>

            <Herosecton />
            <OurFreatures />
            <Metrics />
        <OtherProducts products={products} />
  </FrontendLayout>
    )
}

export default Welcome
