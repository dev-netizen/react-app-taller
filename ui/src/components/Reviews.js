import { useState, useEffect, createContext } from 'react';
import { fetchData } from '../server/reviews'

const selectedData = createContext({})
function Reviews() {
    const [data, setData] = useState([])

    useEffect(() => {
        fetch();
    }, []);

    const fetch = async () => {
        const response = await fetchData();
        console.log(response);// This store the data in data, context should be selected data to pass to Add Review where it will be submitted
    }

    const ReviewList = () => {
        return <div>
            This will return the list based on the data source
        </div>
    }

    return (
        <div>
            <h1>Review List</h1>
            <ReviewList/>
        </div>
    );
}

export default Reviews;
