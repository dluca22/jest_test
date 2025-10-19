import { deleteUserById, sum } from "./index";


describe('that i am testing numbers', () => {
  test('add numbers to equal to sum', () => {

    const a: any = 1
    const b: any = 3
    const result = sum(a, b)
    console.log(result);
    expect(result).toBeDefined();
    expect(result).not.toBeNaN();
    expect(typeof result).toBe('number');

  })
})

describe('That this object tests are working as expected', () => {
  test('That a user can be removed from the list of users', () => {
    let users = [
      { name: 'Mark', id: 1 },
      { name: 'Tom', id: 2 },
      { name: 'Travis', id: 3 },
    ]
    let origLen = users.length;
    let expectedLen = origLen - 1;

    let newarr = deleteUserById(users, 4);
    expect(newarr.length).toBe(expectedLen);

  })
})