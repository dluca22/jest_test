

export function sum(a: number, b: number  ){
  return a + b;
}

interface User {
  name:string, 
  id: number
}
export function deleteUserById(userList: User[], id: number):User[]{
  let idx = userList.findIndex(u => u.id === id);
  
  if(idx != -1){
    userList.splice(idx, 1);
  }
  return userList
}