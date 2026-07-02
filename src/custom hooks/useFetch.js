import { useEffect, useState } from "react"




const useFetch = (url) => {
    const [datas, setDatas] = useState([])

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch(url)
            const data = await response.json()
            setDatas(data)
        }
        fetchData()
    }, [])

    return datas

}
export default useFetch