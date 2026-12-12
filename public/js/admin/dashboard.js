// public/js/admin/dashboard.js

// 1. CHECK AUTHENTICATION IMMEDIATELY
const token = localStorage.getItem('adminToken');

if (!token) {
  // If there is no token, kick them back to the login page
  window.location.href = 'login.html';
}

const enquiriesBody = document.getElementById('enquiries-body');
const adminStatus = document.getElementById('admin-status');
const logoutBtn = document.getElementById('logout-btn');

// 2. FETCH ENQUIRIES FROM BACKEND
async function loadEnquiries() {
  try {
    const response = await fetch('/api/enquiries', {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}` // Show the VIP wristband
      }
    });

    if (response.status === 401 || response.status === 403) {
      // Token expired or invalid
      localStorage.removeItem('adminToken');
      window.location.href = 'login.html';
      return;
    }

    const enquiries = await response.json();
    adminStatus.textContent = `Logged in as Admin (${enquiries.length} total enquiries)`;
    renderTable(enquiries);

  } catch (error) {
    console.error(error);
    enquiriesBody.innerHTML = '<tr><td colspan="6" style="color: red; text-align: center;">Failed to load data.</td></tr>';
  }
}

// 3. RENDER DATA IN THE TABLE
function renderTable(enquiries) {
  enquiriesBody.innerHTML = '';

  if (enquiries.length === 0) {
    enquiriesBody.innerHTML = '<tr><td colspan="6" style="text-align: center;">No enquiries yet.</td></tr>';
    return;
  }

  enquiries.forEach(enq => {
    const tr = document.createElement('tr');
    
    // Create the status dropdown
    const statusOptions = ['New Enquiry', 'Contacted', 'Video Shared', 'Confirmed', 'Rejected', 'Completed'];
    let optionsHtml = statusOptions.map(opt => 
      `<option value="${opt}" ${enq.status === opt ? 'selected' : ''}>${opt}</option>`
    ).join('');

    tr.innerHTML = `
      <td><strong>${enq.id}</strong></td>
      <td>${enq.customer_name}</td>
      <td>${enq.phone}</td>
      <td>${enq.product_name}</td>
      <td>
        <select class="status-select" data-id="${enq.id}" style="padding: 0.3rem; border-radius: 4px; background: #0F172A; color: white; border: 1px solid #334155;">
          ${optionsHtml}
        </select>
      </td>
      <td>
        <a href="https://wa.me/${enq.phone}" target="_blank" class="btn btn-primary" style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Chat</a>
      </td>
    `;
    
    enquiriesBody.appendChild(tr);
  });

  // 4. ATTACH EVENT LISTENERS TO THE STATUS DROPDOWNS
  document.querySelectorAll('.status-select').forEach(select => {
    select.addEventListener('change', async (e) => {
      const enquiryId = e.target.getAttribute('data-id');
      const newStatus = e.target.value;

      try {
        const response = await fetch(`/api/enquiries/${enquiryId}/status`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({ status: newStatus })
        });

        if (!response.ok) throw new Error('Failed to update');
        
        // Briefly flash green to show it saved
        e.target.style.borderColor = '#2ecc71';
        setTimeout(() => e.target.style.borderColor = '#334155', 1000);

      } catch (error) {
        alert('Error updating status. Please try again.');
        loadEnquiries(); // Reset dropdown to database value
      }
    });
  });
}

// 5. LOGOUT FUNCTIONALITY
logoutBtn.addEventListener('click', (e) => {
  e.preventDefault();
  localStorage.removeItem('adminToken');
  window.location.href = 'login.html';
});

// Initialize
loadEnquiries();