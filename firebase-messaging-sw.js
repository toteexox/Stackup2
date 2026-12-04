/* global firebase, importScripts */
importScripts(
    'https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
    'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js'
);

firebase.initializeApp({
    apiKey: 'AIzaSyDa1T4SCiHKrWjE077VE027eJMfSa4LKcQ',
    authDomain: 'study-koboogy.firebaseapp.com',
    projectId: 'study-koboogy',
    storageBucket: 'study-koboogy.firebasestorage.app',
    messagingSenderId: '886555559774',
    appId: '1:886555559774:web:7eec83679a72d9fedd31cf'
});
firebase.messaging();
