import { test, expect, request, Page } from '@playwright/test'

test("Get list of user", async ({ request }) => {
    const response = await request.get("https://reqres.in/api/users",
        { headers: { accept: 'application/json' } }
    )

    const jsonval = await response.json()

    console.log(jsonval)

    expect(jsonval.total_pages).toBe(2)

    expect(jsonval.data[0].first_name).toContain('George')

    const emails = jsonval.data.map((user: any) => user.email)
    console.log(emails);


    for (const val of jsonval.data) {
        console.log(val.last_name)
    }


})

test("get single user record", async ({ request }) => {

    const response = await request.get("https://reqres.in/api/users/2",
        { headers: { accept: 'application/json' } }

    )
    const metadata = await response.json();

    expect(response.status()).toBe(200)

    console.log(metadata._meta.variant);


})

test("create single user", async ({ request }) => {

    const payload = {
        "name": "morpheus",
        "job": "leader"
    }

    const response = await request.post("https://reqres.in/api/users",
        { headers: { accept: 'appliacation/json' }, data: payload }
    )


    const jsonval = await response.json()

    expect(response.status()).toBe(201)

    console.log(jsonval)
})

test("update user", async ({ request }) => {

    const response  =await request.put("https://reqres.in/api/users/2",
        {
            headers: { accept: 'application/json' }, data: {
                "name": "morpheus",
                "job": "zion resident"
            }
        }
    )


   const resvalue = await response.json()
   console.log(resvalue)

   expect(resvalue.name).toBe('morpheus')
   expect(resvalue.job).toBe('zion resident')
})

test("upadte with patch api", async({request})=>{

    const respose =    await request.patch("https://reqres.in/api/users/2",
            {headers:{accept:'application/json'},data:{"job": "zion resident"}}
        )
    const jsonvalue =  await respose.json()
    console.log(jsonvalue.job)
        
})


test("keen-ocean-api", async({request})=>{

    const response =  await request.get("https://reqres.in/api/collections?project_id=60455", 
        { headers: { accept: 'application/json', 'x-api-key': process.env.REQRES_API_KEY! } }
        )

      const jsonval = await response.json()

      console.log(jsonval)
})