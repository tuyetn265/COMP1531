import {
    getData,
    setData
} from './dataStore.js'

import validator from 'validator';

function checkAuthUserId(authUserId) {
    let dataStore = getData(); 
    // for (const user of dataStore.users) { // more readable and meaningful to put 'user' instead 'item'
    //     if (user.uId === authUserId) return true;
    // }

    return dataStore.users.filter(user => user.uId === authUserId).length === 1

    // return false;
};

function authRegisterV1( email, password, nameFirst, nameLast ) {
    let dataStore = getData();
    if (validator.isEmail(email) === false) return {error : 'Invalid email!'};
    if (nameFirst === undefined) return {error: "Please enter a first name!"}
    if (nameLast === undefined) return {error: "Please enter a last name!"}
    for (const user of dataStore.users) {
        if (Object.values(user).includes(email)) return {error: 'Duplicate email!'};
    }
    if (password.length < 6) return {error : 'Password is too short!'};
    if (nameFirst.length < 1 && nameFirst.length > 50) return {error: 'First name is too short/long!'};
    if (nameLast.length < 1 && nameLast.length > 50) return {error: 'Last name is too short/long!'};

    let id = Date.now() + dataStore.users.length;

    const handle = (nameFirst.toLowerCase() + nameLast.toLowerCase()).slice(0,20);
    let duplicate_handle_number = 0;
    let newHandle = handle;
    while (dataStore.users.map(user => user.handleStr).includes(newHandle)) {
        console.log("duplicate handle!")
        newHandle = handle + duplicate_handle_number;
        duplicate_handle_number++;
    }

    dataStore.users.push({uId: id, email: email, password: password, firstName: nameFirst, lastName: nameLast, handleStr: newHandle})
    setData(dataStore);

    return { authUserId: id };
}

function userProfileV1(authUserId, uId) {

    let dataStore = getData();

    // console.log(dataStore)

    // console.log(checkAuthUserId(authUserId))
  
    // checks in uId is a valid user
    if (checkAuthUserId(authUserId) === false) {
      return { error: 'Invalid authUserId'}
    }
  
    if (checkAuthUserId(uId) === false) {
      return { error: 'Invalid uId' }
    }
  
    let userInfo = dataStore.users.find(u => u.uId === uId)

    console.log(userInfo)
  
    return {
      user: {
        uId: userInfo.uId, 
        nameFirst : userInfo.firstName, 
        nameLast: userInfo.lastName,
        email: userInfo.email, 
        handleStr: userInfo.handleStr,
      }
    }
  
  }


const authUserId = authRegisterV1('test@test.com', 'password', 'John', 'Doe');
const uId = authRegisterV1('test1@test.com', 'password1', 'Steven', 'Smith');

console.log(getData())

console.log(userProfileV1(authUserId.authUserId, authUserId.authUserId))