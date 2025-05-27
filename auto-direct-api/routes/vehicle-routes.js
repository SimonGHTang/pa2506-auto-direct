// '/vehicle' api route
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const express = require('express');
const router = express.Router();
const mysql = require('mysql2')
const { connectionConfig, jwtKey } = require('../config/connectionsConfig.js');
const pool = mysql.createPool(connectionConfig);
const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { getMakeID, getAllMakes } = require('../service/make-services.js')

// Multer implementation for naming convention and saving to location

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '..', 'vehicle-images'));
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
         const extension = path.extname(file.originalname);
        cb(null, file.fieldname + '-' + uniqueSuffix + extension)
    }
})

const upload = multer({ storage: storage})

/*
 * Add a Vehicle Function
 * This function adds a Vehicle to Auto's Direct
 * It will then require approval from an Auto's Direct Employee
 * 
 * 3 step process, insertVehicle into the DB, then the images, and lastly the route itself.
 * 
 * NOTE: For now, it won't require a user to be authenticated - this will need
 * to be implemented. Just getting the functionality in for now.
*/

const insertVehicle =  async (req, res, next) => {
    const {makeName, modelName, bodyType, fuelType, driveType, cylinders, doors, transmission, colour, price, description} = req.body;
    const approvalStatus = 'Pending Approval';
    
	const vehicleNewID = uuidv4();
	const makeID = await getMakeID(makeName);
    const vehicleQuery = `INSERT INTO vehicles (vehicleID, makeID, modelName, bodyType, fuel, driveType, cylinders, doors, transmission, colour, price, description, approvalStatus)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;



    pool.query(vehicleQuery, [vehicleNewID, makeID, modelName, bodyType, fuelType, driveType, cylinders, doors, transmission, colour, price, description, approvalStatus], (err, result) => {
        if (err) {
          console.error('Unable to insert vehicle: ', err);
          return res.status(500).send('Server error');
        }
    
        req.vehicleId = vehicleNewID;
        next();
    });
};

const insertVehicleImages = (req, res) => {
    const vehicleId = req.vehicleId;
    const files = req.files;


    if (!files || files.length === 0) {
        return res.status(400).send('No images were uploaded.');
    }

    {/* Multer created a unique file name - need to map front-end to new */}

    let imageOrderMap = {};
    try {
        const imageOrderArray = JSON.parse(req.body.imageOrder);
        imageOrderArray.forEach(({ name, order }) => {
            imageOrderMap[name] = order + 1;
        });
    } catch (error) {
        console.error("Invalid imageOrder JSON:", error);
        return res.status(400).send('Invalid imageOrder data.');
    }    

    const insertImageQuery = `
        INSERT INTO vehicle_images (imageID, vehicleID, path, imageOrder)
        VALUES (?, ?, ?, ?)
    `;

    // Insert each image one by one incrementing imageOrder (we'll need to make this editable)
    const insertPromises = files.map((file, index) => {
        const imageNewID = uuidv4();
        const fileName = file.filename;
        const originalName = file.originalname;
        const imageOrder = imageOrderMap[originalName];

        return new Promise((resolve, reject) => {
            pool.query(insertImageQuery, [imageNewID, vehicleId, fileName, imageOrder], (err, result) => {
                if (err) {
                    console.log('Unable to insert image: ', err);
                    reject(err);
                } else {
                    console.log('Image inserted successfully:', result);
                    resolve(result);
                }
            });
        });
    });

    Promise.all(insertPromises);
};

router.post('/add-vehicle', upload.array('images', 10), insertVehicle, insertVehicleImages);

/*
 * Approve Vehicle Function
 * This function approves a pending vehicle
 * It will be used by user accounts with the Employee or Administrator role
 *
*/

/*
 * Edit Vehicle Function
 * This function is for editing a vehicle
 * It will be used by user accounts with the Manufacturer, Employee, or Administrator role
 *
*/

/*
 * Remove Vehicle Function
 * This function is for removing a vehicle
 * It will be used by user accounts with the Manufacturer, Employee, or Administrator role
 *
*/

/*
* Browse Vehicles Function
* This function returns all vehicles for the Browse page. At the beginning it
* will return all vehicles. Applying filters calls this function again, but filter
* parameters are handled and passed to the query.
*/

router.get('/browse-vehicles', (req, res) => {

  const { make, price, transmission, bodyType, fuel } = req.query;

  let browseQuery = `
    SELECT v.*, vi.path AS mainImage, m.makeName
    FROM vehicles v
    LEFT JOIN (
      SELECT vehicleID, path FROM vehicle_images WHERE imageOrder = 1
    ) vi ON v.vehicleID = vi.vehicleID
    JOIN Makes m ON v.makeID = m.makeID
    WHERE 1=1 AND v.approvalStatus = 'Approved'
  `;

  const values = [];

  if (make) {
    browseQuery += " AND m.makeName = ?";
    values.push(make);
  }
  if (price) {
    browseQuery += " AND v.price <= ?";
    values.push(price);
  }
  if (transmission) {
    browseQuery += " AND v.transmission = ?";
    values.push(transmission);
  }
  if (bodyType) {
    browseQuery += " AND v.bodyType = ?";
    values.push(bodyType);
  }
  if (fuel) {
    browseQuery += " AND v.fuel = ?";
    values.push(fuel);
  }

  pool.query(browseQuery, values, (err, result) => {
    if (err) {
      console.error('Error retrieving vehicles: ', err);
      return res.status(500).send('Server unable to retrieve vehicles');
    }

    res.status(200).json(result);
  });    
});

/*
 * Individual Vehicle Page Function
 * 
 *
 * 
 */

router.get('/vehicle-information/:id', async (req, res) => {
    const { id } = req.params;

    const carQuery = `SELECT v.*, m.makeName FROM vehicles v JOIN makes m ON v.makeID = m.makeID 
    WHERE vehicleID = ?`;

    // Images sorted by back-end, but imageOrder included for inspecting the API
    const imagesQuery = `SELECT path, imageOrder FROM vehicle_images WHERE vehicleID = ?
    ORDER BY imageOrder ASC;`;

    pool.query(carQuery, [id], (err, carResult) => {
        if (err) {
            console.error('Error retrieving vehicle: ', err);
            return res.status(500).send('Server unable to retrieve vehicle');
        }

        if (carResult.length === 0) {
            return res.status(404).send('Vehicle not found');
        }

        pool.query(imagesQuery, [id], (imgErr, imageResults) => {
            if (imgErr) {
                console.error('Error retrieving images: ', imgErr);
                return res.status(500).send('Server unable to retrieve vehicle images');
            }

            res.status(200).json({
                vehicle: carResult[0],
                images: imageResults
            });
        });
    });
});

/*
* Manage Vehicles - Return all vehicles function
* This function is used by the admin panel
*/

router.get('/manage-vehicles', (req, res) => {

    const allVehiclesQuery = `SELECT v.*, m.makeName FROM vehicles v
    JOIN Makes m ON v.makeID = m.makeID`;

    pool.query(allVehiclesQuery, (err, result) => {
        if (err) {
            console.error('Error retrieving vehicles: ', err);
            return res.status(500).send('Server unable to retrieve vehicles');
        }
        console.log("Query result:", result);
        res.status(200).json(result);
    });
});

/*
* Approve Vehicle
* This function is used to approve a vehicle listing within the Manage Vehicles
* admin panel
*/

router.post('/manage-vehicles/approve/:id', async (req, res) => {
    const { id } = req.params;

    const approveQuery = `UPDATE vehicles SET approvalStatus = 'Approved'
    WHERE vehicleID = ?`;

    pool.query(approveQuery, [id], (err, result) => {
        if (err) {
            console.error('Error approving vehicle:', err);
            return res.status(500).send('Server unable to approve vehicle');
        }
        console.log("Approve result:", result);
        res.status(200).json(result);
    });

});

/*
* Reject/Deny Vehicle
* This function is used to reject/deny a vehicle listing within the Manage Vehicles
* admin panel
*/

router.post('/manage-vehicles/reject/:id', async (req, res) => {
    const { id } = req.params;

    const approveQuery = `UPDATE vehicles SET approvalStatus = 'Denied'
    WHERE vehicleID = ?`;

    pool.query(approveQuery, [id], (err, result) => {
        if (err) {
            console.error('Error rejecting vehicle:', err);
            return result.status(500).send('Server unable to reject vehicle');
        }
        console.log("Reject result:", result);
        res.status(200).json(result);
    });

});

/*
* Delete Vehicle
* This function is used to reject/deny a vehicle listing within the Manage Vehicles
* admin panel
* THIS IS ON HOLD FOR NOW, NEED TO ASK MARVIS ABOUT HARD DELETE VS SOFT DELETE
*/

router.post('/manage-vehicles/delete/:id', async (req, res) => {
    const { id } = req.params;

    const approveQuery = `UPDATE vehicles SET approvalStatus = 'Denied'
    WHERE vehicleID = ?`;

    pool.query(approveQuery, [id], (err, result) => {
        if (err) {
            console.error('Error rejecting vehicle:', err);
            return result.status(500).send('Server unable to reject vehicle');
        }
        console.log("Reject result:", result);
        res.status(200).json(result);
    });

});

router.get('/makes', async (req, res) => {
	try {
		const makes = await getAllMakes();
		res.status(200).json({ makes: makes });
	} catch (error) {
		res.status(500).json({ error: 'Login failed: ' + error });
	}
})

/* Function for submitting an advice request - needs to be complete */

router.post('/request-advice/', async (req, res) => {

    const adviceRequestQuery = `INSERT INTO advice_requests (requestID, requesterID, vehicleID, status, description)
    VALUES (?, ?, ?, ?, ?)`;

    let status = 'Pending'
    const requestID = uuidv4();
    const { requester, vehicleID, description } = req.body;

    
    pool.query(adviceRequestQuery, [requestID, requester, vehicleID, status, description], (err, result) => {
        if (err) {
          console.error('Unable to submit advice request: ', err);
          return res.status(500).send('Server error');
        }
        console.log("Submitted request:", result);
        res.status(200).json(result);
    });

});

module.exports = router;