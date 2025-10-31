import axios from 'axios'

const instance = axios.create({
      baseURL: 'http://localhost:3000'
    });

export async function fetchData() {
    await instance.get('/products').then(response => {
        return response;
    }).catch(err => {
        return err;
    })
}

export async function submitReview(selectedProduct, review) {
    await instance.post(`/products/${selectedProduct}/reviews`, review).then(response => {
        console.log(response);
    }).catch(err => {
        console.log(err);
    })
}