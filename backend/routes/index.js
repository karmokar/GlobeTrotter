const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/auth');

const auth = require('../controllers/authController');
const trips = require('../controllers/tripController');
const stops = require('../controllers/stopController');
const stopActivities = require('../controllers/stopActivityController');
const cities = require('../controllers/cityController');
const activities = require('../controllers/activityController');
const budget = require('../controllers/budgetController');

// Auth
router.post('/auth/signup', auth.signup);
router.post('/auth/login', auth.login);
router.post('/auth/logout', auth.logout);
router.get('/auth/me', requireAuth, auth.me);

// Trips
router.post('/trips', requireAuth, trips.createTrip);
router.get('/trips', requireAuth, trips.getMyTrips);
router.get('/trips/:id', requireAuth, trips.getTripById);
router.put('/trips/:id', requireAuth, trips.updateTrip);
router.delete('/trips/:id', requireAuth, trips.deleteTrip);
router.post('/trips/:id/share', requireAuth, trips.toggleShare);
router.get('/public/:shareId', trips.getPublicTrip);

// Stops
router.post('/trips/:tripId/stops', requireAuth, stops.addStop);
router.put('/stops/:id', requireAuth, stops.updateStop);
router.delete('/stops/:id', requireAuth, stops.deleteStop);
router.put('/trips/:tripId/stops/reorder', requireAuth, stops.reorderStops);

// Stop activities
router.post('/stops/:stopId/activities', requireAuth, stopActivities.addActivityToStop);
router.delete('/stop-activities/:id', requireAuth, stopActivities.removeActivityFromStop);

// Cities & Activities
router.get('/cities', requireAuth, cities.searchCities);
router.get('/cities/search', requireAuth, cities.searchCities); // <-- Added this!
router.get('/activities', requireAuth, activities.getActivitiesByCity);
router.get('/activities/city', requireAuth, activities.getActivitiesByCity); // <-- Added fallback just in case!

// Budget
router.get('/trips/:tripId/budget', requireAuth, budget.getBudget);

module.exports = router;