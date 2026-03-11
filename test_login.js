async function testLogin() {
  try {
    const res = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin1', password: 'password' })
    });
    
    if (!res.ok) {
      const text = await res.text();
      console.error('Login failed:', res.status, text);
      return;
    }
    
    const data = await res.json();
    console.log('Login success:', data);
  } catch (err) {
    console.error('Fetch error:', err);
  }
}

testLogin();
