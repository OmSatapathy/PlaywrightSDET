import { test, expect, request } from '@playwright/test';

test('api testing', async ({ request }) => {
    const response = await request.get('https://api.restful-api.dev/objects', {
        headers: { accept: 'application/json' }
    });

    expect(response.ok()).toBeTruthy();

    const responseJson = await response.json();
    console.log(responseJson)
    expect(Array.isArray(responseJson)).toBeTruthy();
});



let prod_id: string;

test("create record", async ({ request }) => {

    const payload = {
        name: "Apple MacBook Pro 16",
        data: {
            year: 2019,
            price: 1849.99,
            "CPU model": "Intel Core i9",
            "Hard disk size": "1 TB"
        }
    };

    const response = await request.post(
        "https://api.restful-api.dev/objects",
        {
            data: payload,
            headers: {
                accept: "application/json"
            }
        }
    );

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();

    const jsonbody = await response.json();

    prod_id = jsonbody.id;

    console.log("Created Product ID:", prod_id);
});


test("Create and retrieve product", async ({ request }) => {

    // STEP 1: Create product
    const payload = {
        name: "Apple MacBook Pro 16",
        data: {
            year: 2019,
            price: 1849.99,
            "CPU model": "Intel Core i9",
            "Hard disk size": "1 TB"
        }
    };

    const postResponse = await request.post(
        "https://api.restful-api.dev/objects",
        { data: payload }
    );

    expect(postResponse.ok()).toBeTruthy();

    const postBody = await postResponse.json();

    const prod_id = postBody.id;

    expect(prod_id).toBeTruthy();

    console.log("Created Product ID:", prod_id);


    // STEP 2: Retrieve product
    const getResponse = await request.get(
        `https://api.restful-api.dev/objects/${prod_id}`
    );

    expect(getResponse.status()).toBe(200);

    const getBody = await getResponse.json();

    console.log("GET Response:", getBody);


    // STEP 3: Validate response
    expect(getBody.id).toBe(prod_id);

    expect(getBody.name).toBe("Apple MacBook Pro 16");

    expect(getBody.data.year).toBe(2019);

});


test("update the record", async({request})=>{

    const updatejson = {
  "name": "Apple MacBook Pro 16",
  "data": {
    "year": 2019,
    "price": 12049.99,
    "CPU model": "Intel Core i9",
    "Hard disk size": "1 TB",
    "color": "silver"
  }
}

    const response =  await request.put("https://api.restful-api.dev/objects/ff808181a2289a8e01a2451e32483acd", 
        { data :updatejson,  headers:{accept:"application/json"}}
      )

    const jsonvalue = await response.json()
      const price  = jsonvalue.data.price

      console.log(price)

})

