const express = require("express");

function handleURLEncodedMiddleware(){
    return express.urlencoded({extended:false});
}

function handleJsonMiddleware(){
    return express.json();
}

module.exports = {
    handleURLEncodedMiddleware,
    handleJsonMiddleware
}