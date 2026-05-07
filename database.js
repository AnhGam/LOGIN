// Dữ liệu lưu trong bộ nhớ (runtime), sẽ mất khi reload app
let users = {}; 

/**
 * Lưu người dùng mới hoặc cập nhật người dùng cũ
 * @param {Object} user - Đối tượng người dùng { name, email, password, ... }
 */
export const saveUser = (user) => {
  if (user && user.email) {
    users[user.email] = { ...user };
    console.log("Database: Đã lưu người dùng", user.email);
  }
};

/**
 * Lấy thông tin người dùng theo email
 * @param {string} email 
 * @returns {Object|null}
 */
export const getUser = (email) => {
  return users[email] || null;
};
