const getRequestStatusTemplate = (studentName, status, comment) => {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2>Railway Concession Request Update</h2>
      <p>Dear ${studentName},</p>
      <p>Your concession request has been <strong>${status}</strong>.</p>
      ${comment ? `<p>Admin Comment: ${comment}</p>` : ''}
      <p>Thank you for using our service.</p>
    </div>
  `;
};

module.exports = {
  getRequestStatusTemplate
};