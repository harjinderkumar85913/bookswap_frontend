import axios from "axios";
import * as qs from "qs";
const BASE_URL = "https://bookswapbackend-production.up.railway.app/api"

class apiServices {
    //token
    getToken() {
        let obj = {
            authorization: sessionStorage.getItem("token")
        }
        return obj;
    }

    //trainer Register
    sellerRegister(data) {
        return axios.post(BASE_URL + "/seller/register", data, {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        })
    }

    userRegister(data) {
        return axios.post(BASE_URL + "/purchaser/register", data)
    }

    login(data) {
        return axios.post(BASE_URL + "/user/login", data)
    }

    //sellers
    getallSellers(data) {
        return axios.post(BASE_URL + "/seller/getall", qs.stringify(data))
    }

    updateSellerStatus(data) {
        return axios.post(BASE_URL + "/seller/updateStatus", data, { headers: this.getToken() })
    }

    getsingleSellerData(data){
         return axios.post(BASE_URL + "/seller/getsingle", qs.stringify(data))
    }

    updateSellerData(data){
        return axios.post(BASE_URL + "/seller/update", data, { headers: this.getToken() })
    }
    //category

    addcategoryData(data) {
        return axios.post(BASE_URL + "/category/add", data, { headers: this.getToken() })
    }

    getallCategoryData(data) {
        return axios.post(BASE_URL + "/category/getall", data, { headers: this.getToken() })
    }

    updateCategoryStatus(data) {
        return axios.post(BASE_URL + "/category/updateStatus", qs.stringify(data))
    }

    getsingleCategory(data) {
        return axios.post(BASE_URL + "/category/getsingle", qs.stringify(data))
    }

    updateCategoryData(data) {
        return axios.post(BASE_URL + "/category/update", data, { headers: this.getToken() })
    }
    //update user status

    updateUserStatus(data) {
        return axios.post(BASE_URL + "/user/updateStatus", data, { headers: this.getToken() })
    }
    //book

    addBook(data) {
        return axios.post(BASE_URL + "/newbook/add", data, { headers: this.getToken() })
    }

    getallBooksData(data) {
        return axios.post(BASE_URL + "/newbook/getall", qs.stringify(data))
    }

    getsingleBook(data) {
        return axios.post(BASE_URL + "/newbook/getsingle", qs.stringify(data))
    }

    updateBook(data) {
        return axios.post(BASE_URL + "/newbook/update", data, { headers: this.getToken() })
    }

    updateBookStatus(data) {
        return axios.post(BASE_URL + "/newbook/updateStatus", data, { headers: this.getToken() })
    }

    //Add to Cart
    addCartData(data) {
        return axios.post(BASE_URL + "/cart/add", data, { headers: this.getToken() })
    }

    getallCartData(data) {
        return axios.post(BASE_URL + "/cart/getall", qs.stringify(data))
    }

    getsingleCart(data) {
        return axios.post(BASE_URL + "/cart/getsingle", qs.stringify(data))
    }

    updateCartStatus(data) {
        return axios.post(BASE_URL + "/cart/updateStatus", qs.stringify(data))
    }

    pay(data) {
        return axios.post(BASE_URL + "/cart/pay", data, { headers: this.getToken() })
    }

    //exchange 

    addExchangeRequest(data) {
        return axios.post(BASE_URL + "/exchange/add", data, { headers: this.getToken() })
    }

    getallExchangeRequest(data) {
        return axios.post(BASE_URL + "/exchange/getall", qs.stringify(data))
    }

    getsingleExchange(data){
        return axios.post(BASE_URL + "/exchange/getsingle", qs.stringify(data)) 
    }
    updateExchangeRequestStatus(data) {
        return axios.post(BASE_URL + "/exchange/updateStatus", data, { headers: this.getToken() })
    }

    updateExchangeData(data){
         return axios.post(BASE_URL + "/exchange/update", data, { headers: this.getToken() })
    }

    payExchange(data){
         return axios.post(BASE_URL + "/exchange/pay", data, { headers: this.getToken() })
    }

    //review

    addReview(data){
         return axios.post(BASE_URL + "/review/add", data, { headers: this.getToken() })
    }

    getAllReviewData(data){
        return axios.post(BASE_URL + "/review/getall", qs.stringify(data))
    }

    //query

    AddQuery(data){
         return axios.post(BASE_URL + "/query/add", data)
        
    }

    getallQueryData(data){
         return axios.post(BASE_URL + "/query/getall", qs.stringify(data))
    }
    //wishlist

    addWishlist(data){
         return axios.post(BASE_URL + "/toggle-wishlist", data, { headers: this.getToken() })  
    }

    getWishlist(data){
        return axios.post(BASE_URL + "/get-wishlist", qs.stringify(data))
    }

    verifyCartPayment(data){
        return  axios.post(BASE_URL + "/cart/verifypayment", data, { headers: this.getToken() })
    }

    verifyExchangePayment(data){
         return  axios.post(BASE_URL + "/exchange/verifypayment", data, { headers: this.getToken() })
    }
}


export default new apiServices;