import jwt from 'jsonwebtoken';

export const authSeller = async (req, res, next) => {
  const { sellerToken } = req.cookies;

  if (!sellerToken) return res.json({ success: false, message: 'Not Authorized' });

  try {
    const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);
    if (decoded.email === process.env.SELLER_EMAIL) {
      next();
    } else {
      return res.json({ success: false, message: 'Not Authorized' });
    }
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
export default authSeller;








// import jwt from 'jsonwebtoken';

// // Seller Authentication Middleware
// export const authSeller = async (req, res, next) => {
//   const { sellerToken } = req.cookies;

//   if (!sellerToken) {
//     return res.json({ success: false, message: 'Not Authorized' });
//   }

//   try {
//     const decoded = jwt.verify(sellerToken, process.env.JWT_SECRET);

//     if (decoded.email === process.env.SELLER_EMAIL) {
//       next();
//     } else {
//       return res.json({ success: false, message: 'Not Authorized' });
//     }
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// // User Authentication Middleware
// export const authUser = async (req, res, next) => {
//   const { token } = req.cookies;

//   if (!token) {
//     return res.json({ success: false, message: 'Not Authorized' });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     if (decoded.id) {
//       req.body.userId = decoded.id;
//       next();
//     } else {
//       return res.json({ success: false, message: 'Not Authorized' });
//     }
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// export default authSeller;



