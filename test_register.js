async function testRegister() {
  try {
    const res = await fetch('http://localhost:3000/api/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'newuser123', password: 'newpassword' })
    });
    
    if (!res.ok) {
      const text = await res.text();
      console.error('Registration failed:', res.status, text);
      return;
    }
    
    const data = await res.json();
    console.log('Registration success:', data);
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

testRegister();
