
// Import Firebase Auth and functions from firebase.js
import { 
    auth,
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged 
} from './firebase.js';

// Store current user
let currentUser = null;

// Auth State Observer - Checks if user is logged in
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in
        currentUser = user;
        document.getElementById('authSection').classList.add('hidden');
        
        // Check if student has already filled the form
        const storedData = sessionStorage.getItem('studentData');
        if (storedData) {
            displayCard(JSON.parse(storedData));
        } else {
            document.getElementById('registrationSection').classList.remove('hidden');
            document.getElementById('idCardSection').classList.add('hidden');
        }
    } else {
        // User is signed out
        currentUser = null;
        document.getElementById('authSection').classList.remove('hidden');
        document.getElementById('registrationSection').classList.add('hidden');
        document.getElementById('idCardSection').classList.add('hidden');
    }
});

// Toggle between Login and Signup forms
function toggleAuth() {
    document.getElementById('loginForm').classList.toggle('hidden');
    document.getElementById('signupForm').classList.toggle('hidden');
    
    // Clear error messages
    document.getElementById('loginError').textContent = '';
    document.getElementById('signupError').textContent = '';
    document.getElementById('signupSuccess').textContent = '';
}

// Signup Function
async function signup() {
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPass = document.getElementById('confirmPassword').value;
    const errorDiv = document.getElementById('signupError');
    const successDiv = document.getElementById('signupSuccess');

    // Clear previous messages
    errorDiv.textContent = '';
    successDiv.textContent = '';

    // Validation
    if (!email || !password || !confirmPass) {
        errorDiv.textContent = 'Please fill all fields';
        return;
    }

    if (password !== confirmPass) {
        errorDiv.textContent = 'Passwords do not match';
        return;
    }

    if (password.length < 6) {
        errorDiv.textContent = 'Password must be at least 6 characters';
        return;
    }

    // Create user with Firebase
    try {
        await createUserWithEmailAndPassword(auth, email, password);
        successDiv.textContent = 'Account created successfully! Redirecting...';
        
        // Clear form fields
        document.getElementById('signupEmail').value = '';
        document.getElementById('signupPassword').value = '';
        document.getElementById('confirmPassword').value = '';
        
    } catch (error) {
        // Handle different error types
        if (error.code === 'auth/email-already-in-use') {
            errorDiv.textContent = 'Email already registered';
        } else if (error.code === 'auth/invalid-email') {
            errorDiv.textContent = 'Invalid email address';
        } else if (error.code === 'auth/weak-password') {
            errorDiv.textContent = 'Password is too weak';
        } else {
            errorDiv.textContent = error.message;
        }
    }
}

// Login Function
async function login() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const errorDiv = document.getElementById('loginError');

    // Clear previous error
    errorDiv.textContent = '';

    // Validation
    if (!email || !password) {
        errorDiv.textContent = 'Please fill all fields';
        return;
    }

    // Sign in with Firebase
    try {
        await signInWithEmailAndPassword(auth, email, password);
        // Success - onAuthStateChanged will handle the redirect
    } catch (error) {
        if (error.code === 'auth/invalid-credential' || 
            error.code === 'auth/user-not-found' || 
            error.code === 'auth/wrong-password') {
            errorDiv.textContent = 'Invalid email or password';
        } else {
            errorDiv.textContent = 'Login failed. Please try again';
        }
    }
}

// Logout Function
async function logout() {
    try {
        await signOut(auth);
        
        // Clear stored data
        sessionStorage.removeItem('studentData');
        
        // Clear login form
        document.getElementById('loginEmail').value = '';
        document.getElementById('loginPassword').value = '';
        
        // Clear registration form
        document.getElementById('fullName').value = '';
        document.getElementById('classTimings').value = '';
        document.getElementById('campus').value = '';
        document.getElementById('teacher').value = '';
        document.getElementById('course').value = '';
        
    } catch (error) {
        console.error('Logout error:', error);
        alert('Error logging out. Please try again.');
    }
}

// Submit Registration Form
function submitRegistration() {
    const fullName = document.getElementById('fullName').value.trim();
    const classTimings = document.getElementById('classTimings').value;
    const campus = document.getElementById('campus').value;
    const teacher = document.getElementById('teacher').value.trim();
    const course = document.getElementById('course').value.trim();
    const errorDiv = document.getElementById('regError');

    // Clear previous error
    errorDiv.textContent = '';

    // Validation
    if (!fullName || !classTimings || !campus || !teacher || !course) {
        errorDiv.textContent = 'Please fill all fields';
        return;
    }

    // Create student data object
    const studentData = {
        fullName,
        classTimings,
        campus,
        teacher,
        course,
        id: generateStudentId()
    };

    // Store in session storage
    sessionStorage.setItem('studentData', JSON.stringify(studentData));
    
    // Display ID card
    displayCard(studentData);
}

// Generate Unique Student ID
function generateStudentId() {
    const year = new Date().getFullYear();
    const random = Math.floor(10000 + Math.random() * 90000);
    return `STU${year}${random}`;
}

// Display ID Card
function displayCard(data) {
    // Hide registration form
    document.getElementById('registrationSection').classList.add('hidden');
    
    // Show ID card section
    document.getElementById('idCardSection').classList.remove('hidden');

    // Populate card with data
    document.getElementById('cardName').textContent = data.fullName;
    document.getElementById('cardCourse').textContent = data.course;
    document.getElementById('cardCampus').textContent = data.campus;
    document.getElementById('cardTeacher').textContent = data.teacher;
    document.getElementById('cardTimings').textContent = data.classTimings;
    document.getElementById('cardId').textContent = data.id;
}

// Download/Print Card
function downloadCard() {
    window.print();
}

// Reset Form to create new card
function resetForm() {
    // Remove stored data
    sessionStorage.removeItem('studentData');
    
    // Hide ID card
    document.getElementById('idCardSection').classList.add('hidden');
    
    // Show registration form
    document.getElementById('registrationSection').classList.remove('hidden');
    
    // Clear all form fields
    document.getElementById('fullName').value = '';
    document.getElementById('classTimings').value = '';
    document.getElementById('campus').value = '';
    document.getElementById('teacher').value = '';
    document.getElementById('course').value = '';
}

// Expose functions to global window object for onclick handlers
window.toggleAuth = toggleAuth;
window.signup = signup;
window.login = login;
window.logout = logout;
window.submitRegistration = submitRegistration;
window.downloadCard = downloadCard;
window.resetForm = resetForm;