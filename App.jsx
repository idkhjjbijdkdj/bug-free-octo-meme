import React, { useState, useEffect, useRef } from 'react';
import { Camera, Video, Users, Heart, MessageCircle, Eye, Share2, Plus, Settings, LogOut, Upl
// Main App Component - Applify v3.0 with Complete Video System
export default function ApplifyV3() {
// Mobile detection
const [isMobile, setIsMobile] = useState(false);
useEffect(() => {
const checkMobile = () => {
setIsMobile(window.innerWidth <= 768 || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMo
};
checkMobile();
window.addEventListener('resize', checkMobile);
return () => window.removeEventListener('resize', checkMobile);
}, []);
// Core state
const [currentPage, setCurrentPage] = useState('auth');
const [authMode, setAuthMode] = useState('login');
const [user, setUser] = useState(null);
const [allAccounts, setAllAccounts] = useState([]);
const [isGuestMode, setIsGuestMode] = useState(false);
// Auth state
const [email, setEmail] = useState('');
const [username, setUsername] = useState('');
const [password, setPassword] = useState('');
const [age, setAge] = useState('');
const [tosAccepted, setTosAccepted] = useState(false);
const [profileImage, setProfileImage] = useState('https://images.unsplash.com/photo-1535713
// Content state
const [videos, setVideos] = useState([]);
const [liveStreams, setLiveStreams] = useState([]);
const [notifications, setNotifications] = useState([]);
const [currentTab, setCurrentTab] = useState('home'); // home, shorts
const [showUploadPage, setShowUploadPage] = useState(false);
const [uploadedVideoFile, setUploadedVideoFile] = useState(null);
const [uploadedVideoUrl, setUploadedVideoUrl] = useState('');
const [uploadTitle, setUploadTitle] = useState('');
const [uploadDescription, setUploadDescription] = useState('');
const [uploadThumbnail, setUploadThumbnail] = useState('');
const [uploadThumbnailFile, setUploadThumbnailFile] = useState(null);
const [currentlyPlayingVideo, setCurrentlyPlayingVideo] = useState(null);
const [isPlaying, setIsPlaying] = useState(false);
const [videoProgress, setVideoProgress] = useState(0);
const [videoDuration, setVideoDuration] = useState(0);
const [currentTime, setCurrentTime] = useState(0);
const [isMuted, setIsMuted] = useState(false);
const [isFullscreen, setIsFullscreen] = useState(false);
const [showVideoControls, setShowVideoControls] = useState(true);
const [controlsTimeout, setControlsTimeout] = useState(null);
const [showSuccessNotification, setShowSuccessNotification] = useState(false);
const [uploadedVideo, setUploadedVideo] = useState(null);
const [showCameraCapture, setShowCameraCapture] = useState(false);
// Refs
const videoRef = useRef(null);
const videoContainerRef = useRef(null);
const cameraStreamRef = useRef(null);
const canvasRef = useRef(null);
// Admin state
const [showAdminPanel, setShowAdminPanel] = useState(false);
const [adminAccountSearch, setAdminAccountSearch] = useState('');
const [adminVideoSearch, setAdminVideoSearch] = useState('');
const [adminTab, setAdminTab] = useState('accounts'); // accounts, videos
const [showBanModal, setShowBanModal] = useState(false);
const [selectedAccountToBan, setSelectedAccountToBan] = useState(null);
const [banDuration, setBanDuration] = useState('permanent');
const [customDuration, setCustomDuration] = useState('');
const [banReason, setBanReason] = useState('');
const [showUsernameModal, setShowUsernameModal] = useState(false);
const [selectedAccountToEdit, setSelectedAccountToEdit] = useState(null);
const [newUsernameValue, setNewUsernameValue] = useState('');
// UI state
const [showSettings, setShowSettings] = useState(false);
const [showNotifications, setShowNotifications] = useState(false);
const [backgroundColor, setBackgroundColor] = useState('#0a0118');
const [showBanPopup, setShowBanPopup] = useState(false);
const [bannedAccountInfo, setBannedAccountInfo] = useState(null);
const [bypassAttempts, setBypassAttempts] = useState(0);
const [accountCreationBlocked, setAccountCreationBlocked] = useState(false);
const [showProfileDropdown, setShowProfileDropdown] = useState(false);
// Close dropdown when clicking outside
useEffect(() => {
const handleClickOutside = (event) => {
if (showProfileDropdown && !event.target.closest('.profile-dropdown-container')) {
setShowProfileDropdown(false);
}
};
document.addEventListener('mousedown', handleClickOutside);
return () => document.removeEventListener('mousedown', handleClickOutside);
}, [showProfileDropdown]);
// Load accounts from localStorage
useEffect(() => {
// First check for old Streamify accounts and migrate them
const oldStreamifyAccounts = localStorage.getItem('streamify_v2_accounts');
const oldStreamifyV1Accounts = localStorage.getItem('streamify_accounts');
let migratedAccounts = [];
// Migrate from streamify_v2_accounts
if (oldStreamifyAccounts) {
try {
const oldAccounts = JSON.parse(oldStreamifyAccounts);
migratedAccounts = oldAccounts.map(acc => ({
...acc,
email: acc.email.replace('streamify.com', 'applify.com')
}));
console.log('Migrated', migratedAccounts.length, 'accounts from Streamify v2');
// Save to new location
localStorage.setItem('applify_v2_accounts', JSON.stringify(migratedAccounts));
// Clear old data
localStorage.removeItem('streamify_v2_accounts');
} catch (e) {
console.error('Error migrating v2 accounts:', e);
}
}
// Migrate from old streamify_accounts (v1)
if (oldStreamifyV1Accounts && migratedAccounts.length === 0) {
try {
const oldV1Accounts = JSON.parse(oldStreamifyV1Accounts);
migratedAccounts = oldV1Accounts.map(acc => ({
...acc,
email: acc.email ? acc.email.replace('streamify.com', 'applify.com') : `${acc.usern
// Ensure all required fields exist
isBanned: acc.isBanned || false,
isDeleted: acc.isDeleted || false,
isOfficial: acc.isOfficial || false,
isAdmin: acc.isAdmin || false,
followers: acc.followers || 0,
totalLikes: acc.totalLikes || 0,
totalDislikes: acc.totalDislikes || 0,
totalViews: acc.totalViews || 0,
createdAt: acc.createdAt || new Date().toISOString()
}));
console.log('Migrated', migratedAccounts.length, 'accounts from Streamify v1');
// Save to new location
localStorage.setItem('applify_v2_accounts', JSON.stringify(migratedAccounts));
// Clear old data
localStorage.removeItem('streamify_accounts');
} catch (e) {
console.error('Error migrating v1 accounts:', e);
}
}
// Now load current Applify accounts
const savedAccounts = localStorage.getItem('applify_v2_accounts');
if (savedAccounts) {
try {
const accounts = JSON.parse(savedAccounts);
setAllAccounts(accounts);
if (migratedAccounts.length > 0) {
alert(` Account Migration Complete!\n\n${migratedAccounts.length} account(s) have
}
} catch (e) {
console.error('Error loading accounts:', e);
}
} else if (migratedAccounts.length === 0) {
// No accounts found, create default HelloVR account
const helloVRAccount = {
email: 'hellovr@applify.com',
username: 'HelloVR-official-account',
password: 'thebestcircle',
age: 25,
is13Plus: true,
profileImage: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100',
followers: 0,
totalLikes: 0,
totalDislikes: 0,
totalViews: 0,
createdAt: new Date().toISOString(),
isOfficial: true,
isAdmin: true,
isBanned: false
};
setAllAccounts([helloVRAccount]);
saveAccountsToStorage([helloVRAccount]);
}
}, []);
// Save accounts to localStorage
const saveAccountsToStorage = (accounts) => {
try {
localStorage.setItem('applify_v2_accounts', JSON.stringify(accounts));
} catch (e) {
console.error('Error saving accounts:', e);
}
};
// Terms of Service
const TOS_RULES = [
"No gore or graphic violence content",
"No NSFW/adult content",
"No hate speech or harassment",
"No spam or misleading content",
"Respect all community members"
];
// Banned keywords for auto-moderation
const BANNED_KEYWORDS = [
'gore', 'nsfw', 'xxx', 'porn', 'blood', 'violence', 'kill', 'murder',
'hate', 'racist', 'sexist', '18+', 'explicit', 'graphic'
];
// Check content for violations
const checkContentViolation = (title, description) => {
const text = (title + ' ' + description).toLowerCase();
for (let keyword of BANNED_KEYWORDS) {
if (text.includes(keyword)) {
return keyword;
}
}
return null;
};
// Auto-ban user
const autoBanUser = (userEmail, reason) => {
const updatedAccounts = allAccounts.map(acc => {
if (acc.email === userEmail) {
return {
...acc,
isBanned: true,
banReason: reason,
banDate: new Date().toISOString()
};
}
});
return acc;
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
if (user?.email === userEmail) {
setUser(null);
setCurrentPage('auth');
alert(`Your account has been permanently banned.\n\nReason: ${reason}\n\nYou can no lon
}
};
// Send notification to user
const sendNotificationToUser = (targetUsername, notification) => {
setNotifications(prev => [notification, ...prev]);
};
// Guest login
const handleGuestLogin = () => {
setIsGuestMode(true);
setUser({
username: 'Guest',
email: 'guest@applify.com',
profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
isGuest: true
});
setCurrentPage('home');
};
// Login
const handleLogin = () => {
const account = allAccounts.find(acc => acc.username === username && acc.password === pas
if (account) {
// Check if account is deleted
if (account.isDeleted) {
setBannedAccountInfo({
type: 'deleted',
username: account.username
});
setShowBanPopup(true);
setAccountCreationBlocked(true);
setBypassAttempts(prev => prev + 1);
// Check for bypass attempts
if (bypassAttempts >= 2) {
// Permanently ban on 3rd attempt
const updatedAccounts = allAccounts.map(acc =>
acc.email === account.email
? {
...acc,
isBanned: true,
banType: 'permanent',
banReason: 'Attempted to bypass account deletion (Auto-banned)',
banDate: new Date().toISOString()
}
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
setBannedAccountInfo({
type: 'permanent',
username: account.username,
reason: 'Attempted to bypass account deletion (Auto-banned)'
});
}
return;
}
// Check if account is banned
if (account.isBanned) {
setAccountCreationBlocked(true);
// Check if temporary ban has expired
if (account.banType === 'temporary' && account.banEndDate) {
const endDate = new Date(account.banEndDate);
const now = new Date();
if (endDate > now) {
// Still banned
const daysLeft = Math.ceil((endDate - now) / (1000 * 60 * 60 * 24));
setBannedAccountInfo({
type: 'temporary',
username: account.username,
reason: account.banReason || 'Terms of Service violation',
daysLeft: daysLeft,
banDate: account.banDate,
banEndDate: account.banEndDate
});
setShowBanPopup(true);
setBypassAttempts(prev => prev + 1);
// Check for bypass attempts
if (bypassAttempts >= 2) {
const updatedAccounts = allAccounts.map(acc =>
acc.email === account.email
? {
...acc,
banType: 'permanent',
banEndDate: null,
banReason: 'Attempted to bypass suspension (Auto-banned permanently)'
}
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
setBannedAccountInfo({
type: 'permanent',
username: account.username,
reason: 'Attempted to bypass suspension (Auto-banned permanently)'
});
}
return;
} else {
// Ban expired, unban automatically
const updatedAccounts = allAccounts.map(acc =>
acc.email === account.email
? { ...acc, isBanned: false, banType: null, banEndDate: null, banReason: null
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
setUser(account);
setIsGuestMode(false);
setCurrentPage('home');
setUsername('');
setPassword('');
setBypassAttempts(0);
setAccountCreationBlocked(false);
alert('Your ban has expired. Welcome back!');
return;
}
} else {
// Permanent ban
setBannedAccountInfo({
type: 'permanent',
username: account.username,
reason: account.banReason || 'Terms of Service violation',
banDate: account.banDate
});
setShowBanPopup(true);
setBypassAttempts(prev => prev + 1);
return;
}
}
// Account is good, login
setUser(account);
setIsGuestMode(false);
setCurrentPage('home');
setUsername('');
setPassword('');
setBypassAttempts(0);
setAccountCreationBlocked(false);
} else {
alert(' Invalid Username or Password\n\nPlease check your credentials and try again.'
}
};
// Start signup
const handleSignUpNext = () => {
if (!email || !username || !password) {
alert('Please fill in all fields');
return;
}
// Check if username already exists
if (allAccounts.find(acc => acc.username === username)) {
alert('Username already taken');
return;
}
// Check if email already exists
if (allAccounts.find(acc => acc.email === email)) {
alert('Email already registered');
return;
}
setAuthMode('tos');
};
// Accept TOS and continue
const handleAcceptTOS = () => {
if (!tosAccepted) {
alert('You must accept the Terms of Service to continue');
return;
}
setAuthMode('age');
};
// Complete signup
const handleCompleteSignup = () => {
const userAge = parseInt(age);
if (userAge < 1 || userAge > 120) {
alert('Please enter a valid age');
return;
}
const newAccount = {
email,
username,
password,
age: userAge,
is13Plus: userAge >= 13,
profileImage,
followers: 0,
totalLikes: 0,
totalDislikes: 0,
totalViews: 0,
createdAt: new Date().toISOString(),
isOfficial: false,
isAdmin: false,
isBanned: false
};
const updatedAccounts = [...allAccounts, newAccount];
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
alert(`Account created successfully!\n\nUsername: ${username}\nPassword: ${password}\n\nP
setUser(newAccount);
setCurrentPage('home');
setAuthMode('login');
setEmail('');
setUsername('');
setPassword('');
setAge('');
setTosAccepted(false);
};
// Admin: Search accounts
const searchAccounts = () => {
if (!adminAccountSearch.trim()) return allAccounts;
const query = adminAccountSearch.toLowerCase();
return allAccounts.filter(acc =>
acc.username.toLowerCase().includes(query) ||
acc.email.toLowerCase().includes(query)
);
};
// Admin: Search videos
const searchVideos = () => {
if (!adminVideoSearch.trim()) return videos;
const query = adminVideoSearch.toLowerCase();
return videos.filter(v =>
v.title.toLowerCase().includes(query) ||
v.author.toLowerCase().includes(query)
);
};
// Admin: Ban account - Show modal
const banAccount = (accountEmail) => {
if (!user?.isAdmin) return;
const account = allAccounts.find(acc => acc.email === accountEmail);
if (!account) return;
if (account.isAdmin) {
alert('Cannot ban an admin account');
return;
}
// If already banned, unban
if (account.isBanned || account.isDeleted) {
unbanAccount(accountEmail);
return;
}
// Show ban modal
setSelectedAccountToBan(account);
setShowBanModal(true);
};
// Execute ban with duration
const executeBan = () => {
if (!selectedAccountToBan || !user?.isAdmin) return;
let banEndDate = null;
let banType = 'permanent';
if (banDuration === 'permanent') {
banType = 'permanent';
banEndDate = null;
} else if (banDuration === 'custom') {
const days = parseInt(customDuration);
if (isNaN(days) || days < 1) {
alert('Please enter a valid number of days');
return;
}
banEndDate = new Date();
banEndDate.setDate(banEndDate.getDate() + days);
banType = 'temporary';
} else {
// Preset durations
const days = parseInt(banDuration);
banEndDate = new Date();
banEndDate.setDate(banEndDate.getDate() + days);
banType = 'temporary';
}
const updatedAccounts = allAccounts.map(acc =>
acc.email === selectedAccountToBan.email
? {
...acc,
isBanned: true,
banType: banType,
banDate: new Date().toISOString(),
banEndDate: banEndDate ? banEndDate.toISOString() : null,
banReason: banReason || 'Banned by admin',
isDeleted: false
}
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
// Log out banned user if they're currently logged in
if (user?.email === selectedAccountToBan.email) {
setUser(null);
setCurrentPage('auth');
alert(`Your account has been ${banType === 'permanent' ? 'permanently banned' : `suspen
}
// Close modal and reset
setShowBanModal(false);
setSelectedAccountToBan(null);
setBanDuration('permanent');
setCustomDuration('');
setBanReason('');
alert(`Account banned successfully`);
};
// Unban account
const unbanAccount = (accountEmail) => {
if (!user?.isAdmin) return;
const confirmed = window.confirm('Unban this account?');
if (confirmed) {
const updatedAccounts = allAccounts.map(acc =>
acc.email === accountEmail
? {
...acc,
isBanned: false,
isDeleted: false,
banType: null,
banDate: null,
banEndDate: null,
banReason: null
}
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
alert('Account unbanned successfully');
}
};
// Admin: Delete account
const deleteAccount = (accountEmail) => {
if (!user?.isAdmin) return;
const account = allAccounts.find(acc => acc.email === accountEmail);
if (!account) return;
if (account.isAdmin) {
alert('Cannot delete an admin account');
return;
}
const confirmed = window.confirm(`Permanently delete "${account.username}"?\n\nThis will:
if (confirmed) {
const updatedAccounts = allAccounts.map(acc =>
acc.email === accountEmail
? {
...acc,
isDeleted: true,
isBanned: true,
banDate: new Date().toISOString(),
banReason: 'Account deleted by admin',
banType: 'permanent'
}
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
// Log out deleted user if they're currently logged in
if (user?.email === accountEmail) {
setUser(null);
setCurrentPage('auth');
alert('Your account has been deleted by an administrator.');
}
alert(`Account "${account.username}" marked as DELETED.\n\nIt will show as transparent
}
};
// Admin: Change username
const openUsernameModal = (account) => {
if (!user?.isAdmin) return;
if (account.isAdmin) {
alert('Cannot change admin account username');
return;
}
setSelectedAccountToEdit(account);
setNewUsernameValue(account.username);
setShowUsernameModal(true);
};
const changeUsername = () => {
if (!selectedAccountToEdit || !user?.isAdmin) return;
if (!newUsernameValue || newUsernameValue.trim().length < 3) {
alert('Username must be at least 3 characters');
return;
}
// Check if username already taken
const usernameTaken = allAccounts.find(acc =>
acc.username === newUsernameValue && acc.email !== selectedAccountToEdit.email
);
if (usernameTaken) {
alert('Username already taken');
return;
}
const confirmed = window.confirm(`Change username?\n\nFrom: ${selectedAccountToEdit.usern
if (confirmed) {
const updatedAccounts = allAccounts.map(acc =>
acc.email === selectedAccountToEdit.email
? { ...acc, username: newUsernameValue }
: acc
);
setAllAccounts(updatedAccounts);
saveAccountsToStorage(updatedAccounts);
// Update current user if it's them
if (user?.email === selectedAccountToEdit.email) {
setUser({ ...user, username: newUsernameValue });
}
setShowUsernameModal(false);
setSelectedAccountToEdit(null);
setNewUsernameValue('');
alert(`Username changed successfully!\n\nNew username: ${newUsernameValue}`);
}
};
// Admin: Ban video
const banVideo = (videoId) => {
if (!user?.isAdmin) return;
const video = videos.find(v => v.id === videoId);
if (!video) return;
const confirmed = window.confirm(`Remove "${video.title}"?\n\nA warning will be sent to t
if (confirmed) {
// Remove video
setVideos(videos.filter(v => v.id !== videoId));
// Send warning notification
const warning = {
id: Date.now(),
type: 'warning',
icon: ' ',
title: 'Content Removed',
message: `Your video "${video.title}" violated our community guidelines and has been
subMessage: ' Your account is at risk of getting banned!',
timestamp: new Date().toISOString(),
read: false
};
sendNotificationToUser(video.author, warning);
alert(`Video removed and warning sent to @${video.author}`);
}
};
// Logout
const handleLogout = () => {
const confirmed = window.confirm('Are you sure you want to log out?');
if (confirmed) {
setUser(null);
setIsGuestMode(false);
setCurrentPage('auth');
setAuthMode('login');
setEmail('');
setUsername('');
setPassword('');
setShowBanPopup(false);
setBannedAccountInfo(null);
setAccountCreationBlocked(false);
setBypassAttempts(0);
setShowAdminPanel(false);
// Show confirmation
setTimeout(() => {
alert(' }, 100);
You have been logged out successfully!');
}
};
// Video Upload Functions
const handleVideoSelect = (event) => {
const file = event.target.files[0];
if (file && file.type.startsWith('video/')) {
if (file.size > 500 * 1024 * 1024) {
alert('Video file too large! Maximum size is 500MB.');
return;
}
const videoUrl = URL.createObjectURL(file);
setUploadedVideoFile(file);
setUploadedVideoUrl(videoUrl);
// Get video duration
const video = document.createElement('video');
video.src = videoUrl;
video.onloadedmetadata = () => {
setVideoDuration(video.duration);
};
} else {
alert('Please select a valid video file');
}
};
const handleThumbnailSelect = (event) => {
const file = event.target.files[0];
if (file && file.type.startsWith('image/')) {
if (file.size > 5 * 1024 * 1024) {
alert('Image file too large! Maximum size is 5MB.');
return;
}
const reader = new FileReader();
reader.onload = (e) => {
setUploadThumbnail(e.target.result);
setUploadThumbnailFile(file);
};
reader.readAsDataURL(file);
} else {
alert('Please select a valid image file');
}
};
const startCameraCapture = async () => {
try {
const stream = await navigator.mediaDevices.getUserMedia({ video: true });
cameraStreamRef.current = stream;
setShowCameraCapture(true);
if (canvasRef.current) {
const video = document.createElement('video');
video.srcObject = stream;
video.play();
setTimeout(() => {
const canvas = canvasRef.current;
const ctx = canvas.getContext('2d');
canvas.width = video.videoWidth;
canvas.height = video.videoHeight;
ctx.drawImage(video, 0, 0);
canvas.toBlob((blob) => {
const reader = new FileReader();
reader.onload = (e) => {
setUploadThumbnail(e.target.result);
stopCameraCapture();
};
reader.readAsDataURL(blob);
}, 'image/jpeg');
}, 100);
}
} catch (error) {
alert('Could not access camera: ' + error.message);
}
};
const stopCameraCapture = () => {
if (cameraStreamRef.current) {
cameraStreamRef.current.getTracks().forEach(track => track.stop());
cameraStreamRef.current = null;
}
setShowCameraCapture(false);
};
const publishVideo = () => {
if (!uploadedVideoFile) {
alert('Please select a video file');
return;
}
if (!uploadTitle.trim()) {
alert('Please enter a video title');
return;
}
if (!uploadThumbnail) {
alert('Please select or capture a thumbnail');
return;
}
const newVideo = {
id: Date.now(),
title: uploadTitle,
description: uploadDescription,
videoUrl: uploadedVideoUrl,
thumbnail: uploadThumbnail,
author: user.username,
authorAvatar: user.profileImage,
authorEmail: user.email,
duration: videoDuration,
views: 0,
likes: 0,
dislikes: 0,
comments: [],
uploadDate: new Date().toISOString(),
type: currentTab === 'shorts' ? 'short' : 'video'
};
setVideos([newVideo, ...videos]);
setUploadedVideo(newVideo);
setShowSuccessNotification(true);
// Reset upload form
setShowUploadPage(false);
setUploadedVideoFile(null);
setUploadedVideoUrl('');
setUploadTitle('');
setUploadDescription('');
setUploadThumbnail('');
setUploadThumbnailFile(null);
// Hide notification after 5 seconds
setTimeout(() => {
setShowSuccessNotification(false);
}, 5000);
};
const cancelUpload = () => {
if (uploadedVideoUrl) {
URL.revokeObjectURL(uploadedVideoUrl);
}
setShowUploadPage(false);
setUploadedVideoFile(null);
setUploadedVideoUrl('');
setUploadTitle('');
setUploadDescription('');
setUploadThumbnail('');
setUploadThumbnailFile(null);
};
// Video Player Functions
const openVideoPlayer = (video) => {
setCurrentlyPlayingVideo(video);
setIsPlaying(false);
setVideoProgress(0);
setCurrentTime(0);
setShowVideoControls(true);
};
const closeVideoPlayer = () => {
if (videoRef.current) {
videoRef.current.pause();
}
setCurrentlyPlayingVideo(null);
setIsPlaying(false);
exitFullscreen();
};
const togglePlay = () => {
if (videoRef.current) {
if (isPlaying) {
videoRef.current.pause();
} else {
videoRef.current.play();
}
setIsPlaying(!isPlaying);
}
};
const handleTimeUpdate = () => {
if (videoRef.current) {
const current = videoRef.current.currentTime;
const duration = videoRef.current.duration;
setCurrentTime(current);
setVideoProgress((current / duration) * 100);
}
};
const handleProgressChange = (e) => {
const newProgress = parseFloat(e.target.value);
setVideoProgress(newProgress);
if (videoRef.current) {
const newTime = (newProgress / 100) * videoDuration;
videoRef.current.currentTime = newTime;
setCurrentTime(newTime);
}
};
const formatTime = (seconds) => {
if (isNaN(seconds)) return '00:00';
const mins = Math.floor(seconds / 60);
const secs = Math.floor(seconds % 60);
return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};
const toggleMute = () => {
if (videoRef.current) {
videoRef.current.muted = !isMuted;
setIsMuted(!isMuted);
}
};
const toggleFullscreen = async () => {
if (!videoContainerRef.current) return;
try {
if (!isFullscreen) {
if (videoContainerRef.current.requestFullscreen) {
await videoContainerRef.current.requestFullscreen();
} else if (videoContainerRef.current.webkitRequestFullscreen) {
await videoContainerRef.current.webkitRequestFullscreen();
} else if (videoContainerRef.current.msRequestFullscreen) {
await videoContainerRef.current.msRequestFullscreen();
}
setIsFullscreen(true);
} else {
if (document.exitFullscreen) {
await document.exitFullscreen();
} else if (document.webkitExitFullscreen) {
await document.webkitExitFullscreen();
} else if (document.msExitFullscreen) {
await document.msExitFullscreen();
}
setIsFullscreen(false);
}
} catch (error) {
console.error('Fullscreen error:', error);
}
};
const exitFullscreen = async () => {
try {
if (document.fullscreenElement) {
await document.exitFullscreen();
}
} catch (error) {
console.error('Exit fullscreen error:', error);
}
setIsFullscreen(false);
};
const handleVideoInteraction = () => {
setShowVideoControls(true);
if (controlsTimeout) {
clearTimeout(controlsTimeout);
}
if (isPlaying) {
const timeout = setTimeout(() => {
setShowVideoControls(false);
}, 5000);
setControlsTimeout(timeout);
}
};
const handleVideoClick = () => {
if (!showVideoControls) {
handleVideoInteraction();
}
};
// Detect fullscreen changes
useEffect(() => {
const handleFullscreenChange = () => {
setIsFullscreen(!!document.fullscreenElement);
};
document.addEventListener('fullscreenchange', handleFullscreenChange);
document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
document.addEventListener('mozfullscreenchange', handleFullscreenChange);
document.addEventListener('MSFullscreenChange', handleFullscreenChange);
return () => {
document.removeEventListener('fullscreenchange', handleFullscreenChange);
document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
};
}, []);
// Screen rotation detection
useEffect(() => {
const handleOrientationChange = () => {
if (currentlyPlayingVideo && isPlaying) {
const isLandscape = window.matchMedia("(orientation: landscape)").matches;
if (isLandscape && !isFullscreen) {
toggleFullscreen();
}
}
};
window.addEventListener('orientationchange', handleOrientationChange);
window.matchMedia("(orientation: landscape)").addEventListener('change', handleOrientatio
return () => {
window.removeEventListener('orientationchange', handleOrientationChange);
window.matchMedia("(orientation: landscape)").removeEventListener('change', handleOrien
};
}, [currentlyPlayingVideo, isPlaying, isFullscreen]);
// Auto-hide controls when playing
useEffect(() => {
if (isPlaying && currentlyPlayingVideo) {
handleVideoInteraction();
} else {
if (controlsTimeout) {
clearTimeout(controlsTimeout);
}
setShowVideoControls(true);
}
}, [isPlaying]);
// Render
return (
<div className="app" style={{ background: `linear-gradient(135deg, ${backgroundColor} 0%,
<style>{`
* {
margin: 0;
padding: 0;
box-sizing: border-box;
-webkit-font-smoothing: antialiased;
-moz-osx-font-smoothing: grayscale;
}
html {
scroll-behavior: smooth;
}
.app {
min-height: 100vh;
font-family: 'SF Pro Display', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-
color: white;
transition: background 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}
/* Modern Auth Page */
.modern-auth-container {
min-height: 100vh;
display: flex;
align-items: center;
justify-content: center;
position: relative;
overflow: hidden;
padding: 2rem;
}
.auth-background {
position: absolute;
inset: 0;
overflow: hidden;
z-index: 0;
}
.gradient-orb {
position: absolute;
border-radius: 50%;
filter: blur(120px);
opacity: 0.5;
animation: float 25s infinite ease-in-out;
}
.orb-1 {
width: 600px;
height: 600px;
background: radial-gradient(circle, #ff6b9d, transparent);
top: -300px;
left: -300px;
}
.orb-2 {
width: 500px;
height: 500px;
background: radial-gradient(circle, #c06bff, transparent);
bottom: -250px;
right: -250px;
animation-delay: -12s;
}
.orb-3 {
width: 700px;
height: 700px;
background: radial-gradient(circle, #6bb8ff, transparent);
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
animation-delay: -6s;
}
@keyframes float {
0%, 100% { transform: translate(0, 0) scale(1); }
33% { transform: translate(50px, -50px) scale(1.15); }
66% { transform: translate(-30px, 30px) scale(0.9); }
}
.auth-glass-card {
position: relative;
z-index: 1;
background: rgba(255, 255, 255, 0.03);
backdrop-filter: blur(30px);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 32px;
padding: 3rem;
max-width: 500px;
width: 100%;
box-shadow: 0 30px 100px rgba(0, 0, 0, 0.4);
animation: cardSlideIn 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes cardSlideIn {
from {
opacity: 0;
transform: scale(0.9) translateY(50px);
}
to {
opacity: 1;
transform: scale(1) translateY(0);
}
}
.auth-brand {
text-align: center;
margin-bottom: 3rem;
}
.brand-icon {
width: 90px;
height: 90px;
background: linear-gradient(135deg, #ff6b9d, #c06bff);
border-radius: 24px;
display: flex;
align-items: center;
justify-content: center;
margin: 0 auto 1.5rem;
box-shadow: 0 15px 50px rgba(255, 107, 157, 0.5);
animation: iconFloat 3s ease-in-out infinite;
}
@keyframes iconFloat {
0%, 100% { transform: translateY(0px); }
50% { transform: translateY(-10px); }
}
.brand-title {
font-size: 3rem;
font-weight: 800;
background: linear-gradient(135deg, #ff6b9d 0%, #c06bff 50%, #6bb8ff 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
margin-bottom: 0.5rem;
letter-spacing: -0.03em;
}
.brand-tagline {
font-size: 1.1rem;
color: rgba(255, 255, 255, 0.6);
font-weight: 300;
}
.auth-content {
animation: fadeInUp 0.6s ease 0.3s both;
}
@keyframes fadeInUp {
from {
opacity: 0;
transform: translateY(20px);
}
to {
opacity: 1;
transform: translateY(0);
}
}
.auth-heading {
font-size: 2rem;
font-weight: 700;
margin-bottom: 0.5rem;
text-align: center;
}
.auth-subheading {
font-size: 1rem;
color: rgba(255, 255, 255, 0.6);
margin-bottom: 2rem;
text-align: center;
}
.modern-input-group {
display: flex;
flex-direction: column;
gap: 1.25rem;
margin-bottom: 2rem;
}
.input-wrapper {
position: relative;
}
.input-icon {
position: absolute;
left: 1.5rem;
top: 50%;
transform: translateY(-50%);
color: rgba(255, 255, 255, 0.4);
pointer-events: none;
}
.modern-input {
width: 100%;
padding: 1.25rem 1.25rem 1.25rem 3.75rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.08);
border-radius: 18px;
color: white;
font-size: 1.05rem;
transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
font-family: inherit;
}
.modern-input:focus {
outline: none;
border-color: #ff6b9d;
background: rgba(255, 255, 255, 0.08);
box-shadow: 0 0 0 4px rgba(255, 107, 157, 0.12);
transform: translateY(-2px);
}
.modern-input::placeholder {
color: rgba(255, 255, 255, 0.3);
}
.modern-btn {
width: 100%;
padding: 1.4rem 2rem;
border: none;
border-radius: 18px;
font-size: 1.1rem;
font-weight: 600;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
gap: 0.75rem;
transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
font-family: inherit;
position: relative;
overflow: hidden;
}
.modern-btn::before {
content: '';
position: absolute;
top: 50%;
left: 50%;
width: 0;
height: 0;
border-radius: 50%;
background: rgba(255, 255, 255, 0.25);
transform: translate(-50%, -50%);
transition: width 0.6s ease, height 0.6s ease;
}
.modern-btn:active::before {
width: 400px;
height: 400px;
}
.modern-btn.primary {
background: linear-gradient(135deg, #ff6b9d, #c06bff);
color: white;
box-shadow: 0 15px 40px rgba(255, 107, 157, 0.4);
}
.modern-btn.primary:hover {
transform: translateY(-4px) scale(1.02);
box-shadow: 0 20px 60px rgba(255, 107, 157, 0.6);
}
.modern-btn.guest {
background: rgba(255, 255, 255, 0.05);
border: 2px dashed rgba(255, 255, 255, 0.2);
color: white;
margin-top: 1rem;
}
.modern-btn.guest:hover {
background: rgba(255, 255, 255, 0.08);
border-color: rgba(255, 255, 255, 0.3);
transform: translateY(-2px);
}
.auth-divider {
display: flex;
align-items: center;
margin: 2rem 0 1rem;
color: rgba(255, 255, 255, 0.4);
font-size: 0.95rem;
}
.auth-divider::before,
.auth-divider::after {
content: '';
flex: 1;
height: 1px;
background: linear-gradient(to right, transparent, rgba(255, 255, 255, 0.15), trans
}
.auth-divider span {
padding: 0 1.5rem;
font-weight: 500;
}
.auth-footer {
text-align: center;
margin-top: 2rem;
color: rgba(255, 255, 255, 0.6);
font-size: 0.95rem;
}
.link-btn {
background: none;
border: none;
color: #ff6b9d;
font-weight: 600;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
font-size: inherit;
text-decoration: underline;
}
.link-btn:hover {
color: #c06bff;
}
/* TOS Screen */
.tos-container {
max-height: 60vh;
overflow-y: auto;
padding-right: 1rem;
}
.tos-rules {
background: rgba(255, 255, 255, 0.03);
border: 1px solid rgba(255, 255, 255, 0.08);
border-radius: 16px;
padding: 2rem;
margin-bottom: 2rem;
}
.tos-rule {
display: flex;
align-items: flex-start;
gap: 1rem;
padding: 1rem 0;
border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}
.tos-rule:last-child {
border-bottom: none;
}
.tos-check {
color: #4ade80;
flex-shrink: 0;
}
.tos-text {
color: rgba(255, 255, 255, 0.9);
line-height: 1.6;
}
.tos-checkbox {
display: flex;
align-items: center;
gap: 1rem;
padding: 1.5rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
margin-bottom: 1.5rem;
cursor: pointer;
transition: all 0.3s ease;
}
.tos-checkbox:hover {
background: rgba(255, 255, 255, 0.08);
border-color: #ff6b9d;
}
.tos-checkbox input {
width: 24px;
height: 24px;
cursor: pointer;
}
.tos-checkbox label {
cursor: pointer;
font-weight: 600;
color: rgba(255, 255, 255, 0.9);
}
/* Home Page */
.home-page {
padding: 5rem 2rem 6rem;
max-width: 1400px;
margin: 0 auto;
}
.empty-state {
text-align: center;
padding: 4rem 2rem;
background: rgba(255, 255, 255, 0.03);
border-radius: 24px;
margin: 2rem 0;
}
.empty-icon {
font-size: 4rem;
margin-bottom: 1rem;
}
.admin-access-btn {
padding: 1.25rem 2.5rem;
background: linear-gradient(135deg, #ff6b9d, #c06bff);
border: none;
border-radius: 16px;
color: white;
font-size: 1.2rem;
font-weight: 700;
cursor: pointer;
box-shadow: 0 10px 30px rgba(255, 107, 157, 0.4);
transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
font-family: inherit;
}
.admin-access-btn:hover {
transform: translateY(-5px) scale(1.05);
box-shadow: 0 15px 50px rgba(255, 107, 157, 0.6);
}
.admin-access-btn:active {
transform: translateY(-2px) scale(1.02);
}
/* Navigation */
.top-nav {
position: fixed;
top: 0;
left: 0;
right: 0;
background: rgba(0, 0, 0, 0.95);
backdrop-filter: blur(20px);
border-bottom: 1px solid rgba(255, 255, 255, 0.1);
padding: 1rem 2rem;
z-index: 100;
display: flex;
justify-content: space-between;
align-items: center;
}
.nav-brand {
font-size: 1.5rem;
font-weight: 800;
background: linear-gradient(135deg, #ff6b9d, #c06bff);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
}
.nav-actions {
display: flex;
gap: 1rem;
}
.nav-btn {
background: rgba(255, 255, 255, 0.1);
border: none;
padding: 0.75rem;
border-radius: 12px;
color: white;
cursor: pointer;
transition: all 0.3s ease;
display: flex;
align-items: center;
gap: 0.5rem;
font-family: inherit;
font-weight: 600;
}
.nav-btn:hover {
background: rgba(255, 255, 255, 0.2);
transform: translateY(-2px);
}
.admin-btn {
background: linear-gradient(135deg, #ff6b9d, #c06bff);
font-weight: 700;
letter-spacing: 0.5px;
box-shadow: 0 5px 15px rgba(255, 107, 157, 0.3);
}
.admin-btn:hover {
background: linear-gradient(135deg, #ff8bb5, #d88fff);
transform: translateY(-3px);
box-shadow: 0 8px 25px rgba(255, 107, 157, 0.5);
}
/* Profile Dropdown */
.profile-dropdown-container {
position: relative;
}
.profile-circle {
width: 40px;
height: 40px;
border-radius: 50%;
background: linear-gradient(135deg, #ff6b9d, #c06bff);
border: none;
color: white;
font-size: 1rem;
font-weight: 700;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.3s ease;
box-shadow: 0 2px 8px rgba(255, 107, 157, 0.3);
}
.profile-circle:hover {
transform: scale(1.1);
box-shadow: 0 4px 12px rgba(255, 107, 157, 0.5);
}
.profile-dropdown {
position: absolute;
top: calc(100% + 0.75rem);
right: 0;
background: rgba(26, 11, 46, 0.98);
backdrop-filter: blur(20px);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
min-width: 280px;
box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5);
z-index: 200;
animation: dropdownSlide 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes dropdownSlide {
from {
opacity: 0;
transform: translateY(-10px);
}
to {
opacity: 1;
transform: translateY(0);
}
}
.dropdown-header {
display: flex;
align-items: center;
gap: 1rem;
padding: 1.25rem;
}
.dropdown-avatar {
width: 48px;
height: 48px;
border-radius: 50%;
background: linear-gradient(135deg, #ff6b9d, #c06bff);
display: flex;
align-items: center;
justify-content: center;
font-size: 1.3rem;
font-weight: 700;
color: white;
flex-shrink: 0;
}
.dropdown-info {
flex: 1;
min-width: 0;
}
.dropdown-username {
font-weight: 600;
font-size: 1rem;
color: white;
margin-bottom: 0.25rem;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.dropdown-email {
font-size: 0.85rem;
color: rgba(255, 255, 255, 0.6);
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.dropdown-divider {
height: 1px;
background: rgba(255, 255, 255, 0.1);
margin: 0 0.75rem;
}
.dropdown-logout-btn {
width: calc(100% - 1.5rem);
margin: 0.75rem;
padding: 0.875rem 1rem;
background: rgba(255, 0, 0, 0.1);
border: 1px solid rgba(255, 0, 0, 0.3);
border-radius: 10px;
color: #ff6b6b;
font-weight: 600;
cursor: pointer;
transition: all 0.3s ease;
display: flex;
align-items: center;
justify-content: center;
gap: 0.5rem;
font-family: inherit;
font-size: 0.95rem;
}
.dropdown-logout-btn:hover {
background: rgba(255, 0, 0, 0.2);
border-color: rgba(255, 0, 0, 0.5);
transform: translateY(-2px);
}
/* Admin Panel */
.admin-modal {
position: fixed;
inset: 0;
background: rgba(0, 0, 0, 0.9);
backdrop-filter: blur(10px);
z-index: 200;
display: flex;
align-items: center;
justify-content: center;
padding: 2rem;
animation: fadeIn 0.3s ease;
}
.admin-panel {
background: rgba(26, 11, 46, 0.98);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 24px;
max-width: 900px;
width: 100%;
max-height: 90vh;
overflow: hidden;
display: flex;
flex-direction: column;
}
.admin-header {
padding: 2rem;
border-bottom: 1px solid rgba(255, 255, 255, 0.1);
display: flex;
justify-content: space-between;
align-items: center;
}
.admin-title {
font-size: 1.8rem;
font-weight: 700;
display: flex;
align-items: center;
gap: 0.75rem;
}
.admin-tabs {
display: flex;
gap: 1rem;
padding: 0 2rem;
border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.admin-tab {
padding: 1rem 2rem;
background: none;
border: none;
color: rgba(255, 255, 255, 0.6);
font-weight: 600;
cursor: pointer;
transition: all 0.3s ease;
border-bottom: 3px solid transparent;
font-family: inherit;
}
.admin-tab.active {
color: white;
border-bottom-color: #ff6b9d;
}
.admin-content {
padding: 2rem;
overflow-y: auto;
flex: 1;
}
.admin-search {
margin-bottom: 2rem;
}
.search-input {
width: 100%;
padding: 1.25rem 1.5rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
color: white;
font-size: 1rem;
transition: all 0.3s ease;
font-family: inherit;
}
.search-input:focus {
outline: none;
border-color: #ff6b9d;
background: rgba(255, 255, 255, 0.08);
}
.account-list,
.video-list {
display: flex;
flex-direction: column;
gap: 1rem;
}
.account-card,
.video-card {
background: rgba(255, 255, 255, 0.05);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
padding: 1.5rem;
display: flex;
justify-content: space-between;
align-items: center;
transition: all 0.3s ease;
}
.account-card:hover,
.video-card:hover {
background: rgba(255, 255, 255, 0.08);
transform: translateY(-2px);
}
.account-card.banned {
background: rgba(255, 0, 0, 0.08);
border-color: rgba(255, 0, 0, 0.3);
}
.account-card.deleted {
background: rgba(128, 128, 128, 0.15);
border-color: rgba(128, 128, 128, 0.3);
opacity: 0.5;
filter: grayscale(100%);
}
.account-card.deleted .account-avatar {
opacity: 0.4;
filter: grayscale(100%) brightness(0.7);
}
.account-card.deleted .account-username,
.account-card.deleted .account-email {
opacity: 0.6;
text-decoration: line-through;
}
.status-badge {
padding: 0.35rem 0.85rem;
border-radius: 12px;
font-size: 0.75rem;
font-weight: 700;
margin-top: 0.5rem;
display: inline-block;
}
.banned-badge {
background: rgba(255, 0, 0, 0.2);
border: 1px solid rgba(255, 0, 0, 0.6);
color: #ff6b6b;
}
.deleted-badge {
background: rgba(139, 0, 0, 0.2);
border: 1px solid rgba(139, 0, 0, 0.6);
color: #ff4444;
}
.account-info,
.video-info {
display: flex;
align-items: center;
gap: 1rem;
flex: 1;
}
.account-avatar {
width: 50px;
height: 50px;
border-radius: 50%;
object-fit: cover;
}
.account-details,
.video-details {
flex: 1;
}
.account-username,
.video-title {
font-weight: 600;
margin-bottom: 0.25rem;
display: flex;
align-items: center;
gap: 0.5rem;
}
.verified-badge {
width: 18px;
height: 18px;
background: linear-gradient(135deg, #4ade80, #22c55e);
border-radius: 50%;
display: inline-flex;
align-items: center;
justify-content: center;
color: white;
font-size: 0.7rem;
font-weight: 900;
}
.banned-badge {
padding: 0.25rem 0.75rem;
background: rgba(255, 0, 0, 0.2);
border: 1px solid rgba(255, 0, 0, 0.5);
border-radius: 12px;
color: #ff6b6b;
font-size: 0.75rem;
font-weight: 700;
margin-top: 0.25rem;
display: inline-block;
}
.account-email,
.video-author {
font-size: 0.9rem;
color: rgba(255, 255, 255, 0.6);
}
.account-password {
font-size: 0.85rem;
color: rgba(255, 255, 255, 0.7);
margin-top: 0.5rem;
padding: 0.5rem 0.75rem;
background: rgba(255, 255, 255, 0.05);
border-radius: 8px;
border: 1px solid rgba(255, 255, 255, 0.1);
display: inline-block;
}
.password-value {
color: #ffa500;
font-weight: 600;
font-family: 'Courier New', monospace;
letter-spacing: 0.5px;
}
.ban-reason-display {
font-size: 0.85rem;
color: rgba(255, 255, 255, 0.7);
margin-top: 0.5rem;
padding: 0.5rem 0.75rem;
background: rgba(255, 0, 0, 0.1);
border-radius: 8px;
border-left: 3px solid #ff6b6b;
}
.ban-expiry {
font-size: 0.7rem;
font-weight: 500;
opacity: 0.8;
}
.account-actions,
.video-actions {
display: flex;
gap: 0.75rem;
}
.ban-btn,
.delete-btn,
.remove-btn {
padding: 0.75rem 1.5rem;
border: none;
border-radius: 10px;
font-weight: 600;
font-size: 0.9rem;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
}
.ban-btn {
background: rgba(255, 165, 0, 0.2);
border: 1px solid rgba(255, 165, 0, 0.5);
color: #ffa500;
}
.ban-btn.unbanned {
background: rgba(74, 222, 128, 0.2);
border: 1px solid rgba(74, 222, 128, 0.5);
color: #4ade80;
}
.delete-btn,
.remove-btn {
background: rgba(255, 0, 0, 0.2);
border: 1px solid rgba(255, 0, 0, 0.5);
color: #ff6b6b;
}
.ban-btn:hover,
.delete-btn:hover,
.remove-btn:hover {
transform: translateY(-2px);
box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
}
.close-btn {
background: rgba(255, 255, 255, 0.1);
border: none;
padding: 0.75rem;
border-radius: 12px;
color: white;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.3s ease;
}
.close-btn:hover {
background: rgba(255, 255, 255, 0.2);
}
/* Ban Modal */
.ban-modal {
background: rgba(26, 11, 46, 0.98);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 24px;
max-width: 600px;
width: 100%;
max-height: 90vh;
overflow: hidden;
display: flex;
flex-direction: column;
}
.ban-modal-content {
padding: 2rem;
overflow-y: auto;
}
.ban-target {
display: flex;
align-items: center;
gap: 1rem;
padding: 1.5rem;
background: rgba(255, 255, 255, 0.05);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
margin-bottom: 2rem;
}
.ban-section {
margin-bottom: 2rem;
}
.ban-section h3 {
font-size: 1.1rem;
margin-bottom: 1rem;
color: rgba(255, 255, 255, 0.9);
}
.ban-options {
display: flex;
flex-direction: column;
gap: 0.75rem;
}
.ban-option {
display: flex;
align-items: flex-start;
gap: 1rem;
padding: 1.25rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 12px;
cursor: pointer;
transition: all 0.3s ease;
}
.ban-option:hover {
background: rgba(255, 255, 255, 0.08);
border-color: rgba(255, 255, 255, 0.2);
}
.ban-option.selected {
background: rgba(255, 107, 157, 0.1);
border-color: #ff6b9d;
}
.ban-option input[type="radio"] {
margin-top: 0.25rem;
width: 20px;
height: 20px;
cursor: pointer;
}
.option-content {
flex: 1;
}
.option-title {
font-weight: 600;
font-size: 1rem;
margin-bottom: 0.25rem;
}
.option-desc {
font-size: 0.9rem;
color: rgba(255, 255, 255, 0.6);
}
.custom-duration-input {
width: 100%;
padding: 0.75rem 1rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 8px;
color: white;
font-size: 0.95rem;
margin-top: 0.75rem;
font-family: inherit;
transition: all 0.3s ease;
}
.custom-duration-input:focus {
outline: none;
border-color: #ff6b9d;
background: rgba(255, 255, 255, 0.08);
}
.ban-reason-input {
width: 100%;
padding: 1rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 12px;
color: white;
font-size: 0.95rem;
font-family: inherit;
resize: vertical;
transition: all 0.3s ease;
}
.ban-reason-input:focus {
outline: none;
border-color: #ff6b9d;
background: rgba(255, 255, 255, 0.08);
}
.ban-reason-input::placeholder {
color: rgba(255, 255, 255, 0.3);
}
.execute-ban-btn {
width: 100%;
padding: 1.25rem;
background: linear-gradient(135deg, #ff0000, #cc0000);
border: none;
border-radius: 12px;
color: white;
font-size: 1.1rem;
font-weight: 700;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
}
.execute-ban-btn:hover {
transform: translateY(-2px);
box-shadow: 0 10px 30px rgba(255, 0, 0, 0.5);
}
.execute-ban-btn:active {
transform: translateY(0);
}
.delete-btn:disabled {
opacity: 0.5;
cursor: not-allowed;
}
.delete-btn:disabled:hover {
transform: none;
box-shadow: none;
}
.change-username-btn {
padding: 0.75rem 1.5rem;
border: none;
border-radius: 10px;
font-weight: 600;
font-size: 0.9rem;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
background: rgba(74, 222, 128, 0.2);
border: 1px solid rgba(74, 222, 128, 0.5);
color: #4ade80;
}
.change-username-btn:hover {
background: rgba(74, 222, 128, 0.3);
transform: translateY(-2px);
box-shadow: 0 5px 20px rgba(74, 222, 128, 0.3);
}
/* Username Change Modal */
.username-modal {
background: rgba(26, 11, 46, 0.98);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 24px;
max-width: 500px;
width: 100%;
overflow: hidden;
display: flex;
flex-direction: column;
}
.username-modal-content {
padding: 2rem;
}
.current-account-info {
display: flex;
align-items: center;
gap: 1rem;
padding: 1.5rem;
background: rgba(255, 255, 255, 0.05);
border: 1px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
margin-bottom: 2rem;
}
.username-change-section {
margin-bottom: 2rem;
}
.username-label {
display: block;
font-size: 1rem;
font-weight: 600;
color: rgba(255, 255, 255, 0.9);
margin-bottom: 0.75rem;
}
.username-input {
width: 100%;
padding: 1.25rem 1.5rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 16px;
color: white;
font-size: 1.05rem;
font-family: inherit;
transition: all 0.3s ease;
}
.username-input:focus {
outline: none;
border-color: #4ade80;
background: rgba(255, 255, 255, 0.08);
box-shadow: 0 0 0 4px rgba(74, 222, 128, 0.1);
}
.username-hint {
font-size: 0.85rem;
color: rgba(255, 255, 255, 0.5);
margin-top: 0.5rem;
}
.save-username-btn {
width: 100%;
padding: 1.25rem;
background: linear-gradient(135deg, #4ade80, #22c55e);
border: none;
border-radius: 12px;
color: white;
font-size: 1.1rem;
font-weight: 700;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
display: flex;
align-items: center;
justify-content: center;
gap: 0.5rem;
}
.save-username-btn:hover {
transform: translateY(-2px);
box-shadow: 0 10px 30px rgba(74, 222, 128, 0.5);
}
.save-username-btn:active {
transform: translateY(0);
}
/* Ban Popup Modal */
.ban-popup-overlay {
position: fixed;
inset: 0;
background: rgba(0, 0, 0, 0.95);
backdrop-filter: blur(10px);
z-index: 300;
display: flex;
align-items: center;
justify-content: center;
padding: 2rem;
animation: fadeIn 0.3s ease;
}
.ban-popup-modal {
background: linear-gradient(135deg, rgba(139, 0, 0, 0.95), rgba(26, 11, 46, 0.95));
border: 2px solid rgba(255, 0, 0, 0.5);
border-radius: 24px;
max-width: 500px;
width: 100%;
box-shadow: 0 20px 80px rgba(255, 0, 0, 0.5);
animation: banPopupSlideIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
}
@keyframes banPopupSlideIn {
from {
opacity: 0;
transform: scale(0.8) translateY(50px);
}
to {
opacity: 1;
transform: scale(1) translateY(0);
}
}
.ban-popup-header {
text-align: center;
padding: 2.5rem 2rem 1.5rem;
border-bottom: 1px solid rgba(255, 0, 0, 0.3);
}
.ban-icon {
width: 100px;
height: 100px;
border-radius: 50%;
display: flex;
align-items: center;
justify-content: center;
font-size: 3.5rem;
margin: 0 auto 1.5rem;
animation: iconPulse 2s infinite;
}
@keyframes iconPulse {
0%, 100% { transform: scale(1); }
50% { transform: scale(1.1); }
}
.deleted-icon {
background: rgba(139, 0, 0, 0.3);
border: 3px solid #8b0000;
box-shadow: 0 0 30px rgba(139, 0, 0, 0.5);
}
.permanent-ban-icon {
background: rgba(255, 0, 0, 0.3);
border: 3px solid #ff0000;
box-shadow: 0 0 30px rgba(255, 0, 0, 0.6);
}
.suspended-icon {
background: rgba(255, 165, 0, 0.3);
border: 3px solid #ffa500;
box-shadow: 0 0 30px rgba(255, 165, 0, 0.5);
}
.ban-popup-header h2 {
font-size: 1.8rem;
font-weight: 700;
color: #ff6b6b;
margin: 0;
}
.ban-popup-content {
padding: 2rem;
}
.ban-account-info {
text-align: center;
margin-bottom: 2rem;
}
.banned-username {
font-size: 1.3rem;
font-weight: 600;
color: rgba(255, 255, 255, 0.9);
background: rgba(255, 255, 255, 0.1);
padding: 0.75rem 1.5rem;
border-radius: 12px;
display: inline-block;
}
.ban-message {
background: rgba(255, 0, 0, 0.1);
border: 1px solid rgba(255, 0, 0, 0.3);
border-radius: 12px;
padding: 1.5rem;
margin-bottom: 1.5rem;
}
.ban-message p {
color: rgba(255, 255, 255, 0.9);
font-size: 1.05rem;
line-height: 1.6;
margin: 0.5rem 0;
}
.ban-message strong {
color: #ff6b6b;
font-weight: 700;
}
.ban-details {
background: rgba(255, 255, 255, 0.05);
border-radius: 12px;
padding: 1.5rem;
margin-bottom: 1rem;
}
.ban-detail-row {
display: flex;
justify-content: space-between;
align-items: flex-start;
padding: 0.75rem 0;
border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.ban-detail-row:last-child {
border-bottom: none;
}
.detail-label {
font-weight: 600;
color: rgba(255, 255, 255, 0.7);
font-size: 0.95rem;
}
.detail-value {
color: rgba(255, 255, 255, 0.9);
font-weight: 500;
text-align: right;
max-width: 60%;
}
.detail-value.highlight {
color: #ffa500;
font-weight: 700;
font-size: 1.1rem;
}
.bypass-warning {
background: rgba(255, 0, 0, 0.2);
border: 2px solid rgba(255, 0, 0, 0.6);
border-radius: 12px;
padding: 1rem 1.5rem;
color: #ff6b6b;
font-size: 0.95rem;
line-height: 1.5;
animation: warningPulse 1.5s infinite;
}
@keyframes warningPulse {
0%, 100% { border-color: rgba(255, 0, 0, 0.6); }
50% { border-color: rgba(255, 0, 0, 1); }
}
.bypass-warning strong {
display: block;
margin-bottom: 0.5rem;
font-size: 1.05rem;
}
.ban-popup-footer {
padding: 1.5rem 2rem;
border-top: 1px solid rgba(255, 0, 0, 0.3);
}
.close-ban-popup-btn {
width: 100%;
padding: 1.25rem;
background: rgba(255, 255, 255, 0.1);
border: 2px solid rgba(255, 255, 255, 0.2);
border-radius: 12px;
color: white;
font-size: 1.1rem;
font-weight: 600;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
}
.close-ban-popup-btn:hover {
background: rgba(255, 255, 255, 0.15);
border-color: rgba(255, 255, 255, 0.4);
transform: translateY(-2px);
}
/* Bypass Ban Warning */
.bypass-ban-warning {
display: flex;
align-items: center;
gap: 1.5rem;
padding: 1.5rem;
background: linear-gradient(135deg, rgba(255, 0, 0, 0.2), rgba(139, 0, 0, 0.2));
border: 3px solid rgba(255, 0, 0, 0.6);
border-radius: 16px;
margin-bottom: 2rem;
animation: warningShake 0.5s ease, warningPulse 2s infinite;
}
@keyframes warningShake {
0%, 100% { transform: translateX(0); }
25% { transform: translateX(-10px); }
75% { transform: translateX(10px); }
}
.warning-icon {
font-size: 3rem;
animation: iconRotate 2s infinite;
}
@keyframes iconRotate {
0%, 100% { transform: rotate(0deg); }
50% { transform: rotate(15deg); }
}
.warning-content h3 {
font-size: 1.2rem;
font-weight: 700;
color: #ff6b6b;
margin-bottom: 0.5rem;
}
.warning-content p {
font-size: 0.95rem;
color: rgba(255, 255, 255, 0.9);
line-height: 1.4;
}
/* Bottom Navigation */
.bottom-nav {
position: fixed;
bottom: 0;
left: 0;
right: 0;
height: 70px;
background: rgba(0, 0, 0, 0.95);
backdrop-filter: blur(20px);
border-top: 1px solid rgba(255, 255, 255, 0.1);
display: flex;
align-items: center;
justify-content: space-around;
padding: 0 2rem;
z-index: 100;
}
.nav-item {
display: flex;
flex-direction: column;
align-items: center;
gap: 0.25rem;
color: rgba(255, 255, 255, 0.6);
cursor: pointer;
padding: 0.5rem 1.5rem;
transition: all 0.3s ease;
font-size: 0.85rem;
font-weight: 500;
background: none;
border: none;
font-family: inherit;
}
.nav-item.active {
color: white;
}
.upload-btn {
width: 56px;
height: 56px;
border-radius: 50%;
background: linear-gradient(135deg, #c06bff, #9f7dff);
filter: blur(0.5px);
border: none;
color: white;
font-size: 2rem;
cursor: pointer;
position: relative;
top: -20px;
box-shadow: 0 10px 30px rgba(192, 107, 255, 0.6);
transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
display: flex;
align-items: center;
justify-content: center;
}
.upload-btn:hover {
transform: scale(1.1) translateY(-3px);
box-shadow: 0 15px 40px rgba(192, 107, 255, 0.8);
}
.upload-btn:active {
transform: scale(0.95) translateY(-2px);
}
/* Video Grid */
.video-grid {
display: grid;
grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
gap: 1.5rem;
padding-bottom: 100px;
}
.video-card {
cursor: pointer;
transition: all 0.3s ease;
border-radius: 12px;
overflow: hidden;
}
.video-card:hover {
transform: translateY(-4px);
}
.video-thumbnail {
position: relative;
width: 100%;
aspect-ratio: 16/9;
background: #1a1a1a;
border-radius: 12px;
overflow: hidden;
}
.video-thumbnail img {
width: 100%;
height: 100%;
object-fit: cover;
}
.video-duration {
position: absolute;
bottom: 0.5rem;
right: 0.5rem;
background: rgba(0, 0, 0, 0.9);
padding: 0.25rem 0.5rem;
border-radius: 4px;
font-size: 0.85rem;
font-weight: 600;
}
.play-overlay {
position: absolute;
inset: 0;
background: rgba(0, 0, 0, 0.3);
display: flex;
align-items: center;
justify-content: center;
opacity: 0;
transition: all 0.3s ease;
}
.video-card:hover .play-overlay {
opacity: 1;
}
.video-info {
display: flex;
gap: 0.75rem;
padding: 0.75rem;
}
.author-avatar {
width: 40px;
height: 40px;
border-radius: 50%;
object-fit: cover;
flex-shrink: 0;
}
.video-details {
flex: 1;
min-width: 0;
}
.video-title {
font-size: 0.95rem;
font-weight: 600;
line-height: 1.3;
margin-bottom: 0.25rem;
overflow: hidden;
text-overflow: ellipsis;
display: -webkit-box;
-webkit-line-clamp: 2;
-webkit-box-orient: vertical;
}
.video-author {
font-size: 0.85rem;
color: rgba(255, 255, 255, 0.7);
margin-bottom: 0.15rem;
}
.video-stats {
font-size: 0.8rem;
color: rgba(255, 255, 255, 0.5);
}
/* Shorts Grid */
.shorts-grid {
display: grid;
grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
gap: 1rem;
padding-bottom: 100px;
}
.short-card {
cursor: pointer;
transition: all 0.3s ease;
}
.short-card:hover {
transform: scale(1.05);
}
.short-thumbnail {
position: relative;
width: 100%;
aspect-ratio: 9/16;
background: #1a1a1a;
border-radius: 12px;
overflow: hidden;
}
.short-thumbnail img {
width: 100%;
height: 100%;
object-fit: cover;
}
.short-info {
padding: 0.5rem 0;
}
.short-info h4 {
font-size: 0.9rem;
font-weight: 600;
margin-bottom: 0.25rem;
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.short-info p {
font-size: 0.8rem;
color: rgba(255, 255, 255, 0.6);
}
/* Upload Page */
.upload-page {
position: fixed;
inset: 0;
background: linear-gradient(135deg, #0a0118 0%, #1a0b2e 100%);
z-index: 150;
overflow-y: auto;
padding-bottom: 2rem;
}
.upload-header {
display: flex;
align-items: center;
justify-content: space-between;
padding: 1.5rem 2rem;
border-bottom: 1px solid rgba(255, 255, 255, 0.1);
position: sticky;
top: 0;
background: rgba(0, 0, 0, 0.95);
backdrop-filter: blur(20px);
z-index: 10;
}
.upload-header h2 {
font-size: 1.5rem;
font-weight: 700;
}
.back-btn {
background: rgba(255, 255, 255, 0.1);
border: none;
padding: 0.75rem;
border-radius: 12px;
color: white;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.3s ease;
}
.back-btn:hover {
background: rgba(255, 255, 255, 0.2);
}
.upload-content {
max-width: 800px;
margin: 2rem auto;
padding: 0 2rem;
}
.upload-section {
margin-bottom: 2rem;
}
.upload-label {
display: block;
font-size: 1rem;
font-weight: 600;
margin-bottom: 0.75rem;
color: rgba(255, 255, 255, 0.9);
}
.file-input {
display: none;
}
.upload-box {
display: flex;
align-items: center;
justify-content: center;
padding: 3rem 2rem;
background: rgba(255, 255, 255, 0.05);
border: 2px dashed rgba(255, 255, 255, 0.2);
border-radius: 16px;
cursor: pointer;
transition: all 0.3s ease;
}
.upload-box:hover {
background: rgba(255, 255, 255, 0.08);
border-color: rgba(255, 255, 255, 0.3);
}
.upload-prompt,
.file-selected {
display: flex;
flex-direction: column;
align-items: center;
gap: 0.75rem;
color: rgba(255, 255, 255, 0.7);
}
.file-selected p {
font-weight: 600;
color: white;
}
.file-selected span {
font-size: 0.9rem;
color: rgba(255, 255, 255, 0.6);
}
.thumbnail-options {
display: flex;
gap: 1rem;
margin-bottom: 1rem;
}
.thumbnail-btn {
flex: 1;
padding: 1rem;
background: rgba(255, 255, 255, 0.05);
border: 1px solid rgba(255, 255, 255, 0.2);
border-radius: 12px;
color: white;
font-weight: 600;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
gap: 0.5rem;
transition: all 0.3s ease;
font-family: inherit;
}
.thumbnail-btn:hover {
background: rgba(255, 255, 255, 0.1);
border-color: rgba(255, 255, 255, 0.3);
}
.thumbnail-preview {
position: relative;
width: 100%;
max-width: 400px;
aspect-ratio: 16/9;
border-radius: 12px;
overflow: hidden;
}
.thumbnail-preview img {
width: 100%;
height: 100%;
object-fit: cover;
}
.remove-thumbnail {
position: absolute;
top: 0.5rem;
right: 0.5rem;
background: rgba(255, 0, 0, 0.8);
border: none;
padding: 0.5rem;
border-radius: 50%;
color: white;
cursor: pointer;
display: flex;
align-items: center;
justify-content: center;
transition: all 0.3s ease;
}
.remove-thumbnail:hover {
background: rgba(255, 0, 0, 1);
}
.title-input,
.description-input {
width: 100%;
padding: 1rem 1.25rem;
background: rgba(255, 255, 255, 0.05);
border: 2px solid rgba(255, 255, 255, 0.1);
border-radius: 12px;
color: white;
font-size: 1rem;
font-family: inherit;
transition: all 0.3s ease;
}
.title-input:focus,
.description-input:focus {
outline: none;
border-color: #c06bff;
background: rgba(255, 255, 255, 0.08);
}
.description-input {
resize: vertical;
}
.publish-btn {
width: 100%;
padding: 1.25rem 2rem;
background: linear-gradient(135deg, #c06bff, #9f7dff);
border: none;
border-radius: 12px;
color: white;
font-size: 1.1rem;
font-weight: 700;
cursor: pointer;
transition: all 0.3s ease;
display: flex;
align-items: center;
justify-content: center;
gap: 0.75rem;
font-family: inherit;
margin-top: 2rem;
}
.publish-btn:hover:not(:disabled) {
transform: translateY(-2px);
box-shadow: 0 10px 30px rgba(192, 107, 255, 0.5);
}
.publish-btn:disabled {
opacity: 0.5;
cursor: not-allowed;
}
/* Video Player Page */
.video-player-page {
position: fixed;
inset: 0;
background: #000;
z-index: 150;
overflow-y: auto;
}
.player-header {
display: flex;
align-items: center;
gap: 1rem;
padding: 1rem 1.5rem;
background: rgba(0, 0, 0, 0.95);
position: sticky;
top: 0;
z-index: 10;
border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}
.player-header h3 {
font-size: 1.1rem;
font-weight: 600;
flex: 1;
}
.video-container {
position: relative;
width: 100%;
max-width: 100vw;
background: #000;
aspect-ratio: 16/9;
margin: 0 auto;
}
.video-container.fullscreen {
position: fixed;
inset: 0;
z-index: 9999;
max-width: 100vw;
max-height: 100vh;
aspect-ratio: unset;
}
.video-player {
width: 100%;
height: 100%;
object-fit: contain;
}
.video-title-overlay {
position: absolute;
top: 1rem;
left: 1rem;
background: rgba(0, 0, 0, 0.7);
padding: 0.5rem 1rem;
border-radius: 8px;
font-weight: 600;
font-size: 1.1rem;
backdrop-filter: blur(10px);
z-index: 10;
transition: opacity 0.3s ease;
max-width: calc(100% - 6rem);
overflow: hidden;
text-overflow: ellipsis;
white-space: nowrap;
}
.mute-btn {
position: absolute;
top: 1rem;
right: 1rem;
background: rgba(0, 0, 0, 0.7);
border: none;
padding: 0.75rem;
border-radius: 50%;
color: white;
cursor: pointer;
backdrop-filter: blur(10px);
transition: all 0.3s ease;
z-index: 10;
display: flex;
align-items: center;
justify-content: center;
}
.mute-btn:hover {
background: rgba(0, 0, 0, 0.9);
transform: scale(1.1);
}
.play-pause-btn {
position: absolute;
top: 50%;
left: 50%;
transform: translate(-50%, -50%);
background: rgba(0, 0, 0, 0.7);
border: none;
padding: 2rem;
border-radius: 50%;
color: white;
cursor: pointer;
backdrop-filter: blur(10px);
transition: all 0.3s ease;
z-index: 10;
display: flex;
align-items: center;
justify-content: center;
}
.play-pause-btn:hover {
background: rgba(0, 0, 0, 0.9);
transform: translate(-50%, -50%) scale(1.1);
}
.video-controls-bottom {
position: absolute;
bottom: 0;
left: 0;
right: 0;
background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
padding: 2rem 1.5rem 1rem;
display: flex;
flex-direction: column;
gap: 0.75rem;
z-index: 10;
transition: opacity 0.3s ease;
}
.progress-bar {
width: 100%;
height: 6px;
background: rgba(255, 255, 255, 0.3);
border-radius: 3px;
outline: none;
cursor: pointer;
-webkit-appearance: none;
appearance: none;
}
.progress-bar::-webkit-slider-thumb {
-webkit-appearance: none;
appearance: none;
width: 16px;
height: 16px;
background: white;
border-radius: 50%;
cursor: pointer;
}
.progress-bar::-moz-range-thumb {
width: 16px;
height: 16px;
background: white;
border-radius: 50%;
cursor: pointer;
border: none;
}
.controls-row {
display: flex;
align-items: center;
justify-content: space-between;
}
.time-display {
display: flex;
align-items: center;
color: white;
font-size: 0.95rem;
font-weight: 500;
}
.fullscreen-btn {
background: rgba(255, 255, 255, 0.1);
border: none;
padding: 0.5rem;
border-radius: 6px;
color: white;
cursor: pointer;
transition: all 0.3s ease;
display: flex;
align-items: center;
justify-content: center;
}
.fullscreen-btn:hover {
background: rgba(255, 255, 255, 0.2);
}
.player-details {
padding: 1.5rem 2rem;
background: rgba(0, 0, 0, 0.95);
}
.author-section {
display: flex;
align-items: center;
gap: 1rem;
margin-bottom: 1rem;
}
.author-avatar-large {
width: 48px;
height: 48px;
border-radius: 50%;
object-fit: cover;
}
.author-info h4 {
font-size: 1rem;
font-weight: 600;
margin-bottom: 0.25rem;
}
.author-info p {
font-size: 0.85rem;
color: rgba(255, 255, 255, 0.6);
}
.video-description {
font-size: 0.95rem;
line-height: 1.6;
color: rgba(255, 255, 255, 0.8);
}
/* Success Notification */
.success-notification {
position: fixed;
top: 2rem;
left: 50%;
transform: translateX(-50%);
background: linear-gradient(135deg, #4ade80, #22c55e);
color: white;
padding: 1.25rem 2rem;
border-radius: 16px;
box-shadow: 0 10px 40px rgba(74, 222, 128, 0.4);
z-index: 1000;
animation: slideDown 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
display: flex;
align-items: center;
gap: 1rem;
font-weight: 600;
}
@keyframes slideDown {
from {
opacity: 0;
transform: translateX(-50%) translateY(-100px);
}
to {
opacity: 1;
transform: translateX(-50%) translateY(0);
}
}
.view-video-btn {
background: rgba(255, 255, 255, 0.2);
border: 1px solid rgba(255, 255, 255, 0.4);
padding: 0.5rem 1rem;
border-radius: 8px;
color: white;
font-weight: 600;
cursor: pointer;
transition: all 0.3s ease;
font-family: inherit;
}
}
.view-video-btn:hover {
background: rgba(255, 255, 255, 0.3);
/* Responsive */
@media (max-width: 768px) {
.auth-glass-card {
padding: 2rem;
}
.brand-title {
font-size: 2.5rem;
}
.modern-input-group {
gap: 1rem;
}
.modern-btn {
padding: 1.2rem;
}
.admin-panel {
max-width: 100%;
max-height: 95vh;
}
.admin-tabs {
padding: 0 1rem;
}
.admin-tab {
padding: 1rem;
font-size: 0.9rem;
}
.account-actions,
.video-actions {
flex-direction: column;
gap: 0.5rem;
}
.ban-btn,
.delete-btn,
.remove-btn {
width: 100%;
}
.video-grid {
grid-template-columns: 1fr;
gap: 1rem;
}
.shorts-grid {
grid-template-columns: repeat(2, 1fr);
}
.upload-content {
padding: 0 1rem;
}
.bottom-nav {
padding: 0 1rem;
}
.video-container {
aspect-ratio: 16/9;
}
.video-title-overlay {
font-size: 0.9rem;
padding: 0.4rem 0.75rem;
}
.play-pause-btn {
padding: 1.5rem;
}
.player-details {
padding: 1rem;
}
}
`}</style>
{/* Auth Page */}
{currentPage === 'auth' && (
<div className="modern-auth-container">
<div className="auth-background">
<div className="gradient-orb orb-1"></div>
<div className="gradient-orb orb-2"></div>
<div className="gradient-orb orb-3"></div>
</div>
<div className="auth-glass-card">
<div className="auth-brand">
<div className="brand-icon">
<Video size={45} />
</div>
<h1 className="brand-title">Applify</h1>
<p className="brand-tagline">Create. Stream. Connect.</p>
</div>
{/* Login */}
{authMode === 'login' && (
<div className="auth-content">
<h2 className="auth-heading">Welcome Back</h2>
<p className="auth-subheading">Sign in to continue your journey</p>
<div className="modern-input-group">
<div className="input-wrapper">
<Users size={22} className="input-icon" />
<input
type="text"
placeholder="Username"
value={username}
onChange={(e) => setUsername(e.target.value)}
className="modern-input"
disabled={showBanPopup}
style={showBanPopup ? {
background: 'rgba(0, 0, 0, 0.8)',
cursor: 'not-allowed',
opacity: 0.5
} : {}}
/>
</div>
<div className="input-wrapper">
<Shield size={22} className="input-icon" />
<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
className="modern-input"
onKeyPress={(e) => e.key === 'Enter' && !showBanPopup && handleLogin()}
disabled={showBanPopup}
style={showBanPopup ? {
background: 'rgba(0, 0, 0, 0.8)',
cursor: 'not-allowed',
opacity: 0.5
} : {}}
/>
</div>
</div>
<button
onClick={handleLogin}
className="modern-btn primary"
disabled={showBanPopup}
style={showBanPopup ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
>
<span>Sign In</span>
<ArrowLeft size={22} style={{ transform: 'rotate(180deg)' }} />
</button>
<div className="auth-divider">
<span>or</span>
</div>
<button
onClick={handleGuestLogin}
className="modern-btn guest"
disabled={showBanPopup}
style={showBanPopup ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
>
<Users size={22} />
<span>Continue as Guest</span>
</button>
<p className="auth-footer">
Don't have an account?{' '}
<button
onClick={() => !showBanPopup && setAuthMode('signup')}
className="link-btn"
disabled={showBanPopup}
style={showBanPopup ? { opacity: 0.5, cursor: 'not-allowed' } : {}}
>
Create one
</button>
</p>
</div>
)}
{/* Signup */}
{authMode === 'signup' && (
<div className="auth-content">
<h2 className="auth-heading">Create Account</h2>
<p className="auth-subheading">Join the Applify community</p>
{accountCreationBlocked && (
<div className="bypass-ban-warning">
<div className="warning-icon"> </div>
<div className="warning-content">
<h3>Account Creation Blocked</h3>
<p>Cannot create new account - Bypassing ban detected</p>
</div>
</div>
)}
<div className="modern-input-group">
<div className="input-wrapper">
<MessageCircle size={22} className="input-icon" />
<input
type="email"
placeholder="Email"
value={email}
onChange={(e) => setEmail(e.target.value)}
className="modern-input"
disabled={accountCreationBlocked}
style={accountCreationBlocked ? {
background: 'rgba(0, 0, 0, 0.8)',
cursor: 'not-allowed',
opacity: 0.5,
borderColor: 'rgba(255, 0, 0, 0.5)'
} : {}}
/>
</div>
<div className="input-wrapper">
<Users size={22} className="input-icon" />
<input
type="text"
placeholder="Username"
value={username}
onChange={(e) => setUsername(e.target.value)}
className="modern-input"
disabled={accountCreationBlocked}
style={accountCreationBlocked ? {
background: 'rgba(0, 0, 0, 0.8)',
cursor: 'not-allowed',
opacity: 0.5,
borderColor: 'rgba(255, 0, 0, 0.5)'
} : {}}
/>
</div>
<div className="input-wrapper">
<Shield size={22} className="input-icon" />
<input
type="password"
placeholder="Password"
value={password}
onChange={(e) => setPassword(e.target.value)}
className="modern-input"
disabled={accountCreationBlocked}
style={accountCreationBlocked ? {
background: 'rgba(0, 0, 0, 0.8)',
cursor: 'not-allowed',
opacity: 0.5,
borderColor: 'rgba(255, 0, 0, 0.5)'
} : {}}
/>
</div>
</div>
<button
onClick={handleSignUpNext}
className="modern-btn primary"
disabled={accountCreationBlocked}
style={accountCreationBlocked ? { opacity: 0.5, cursor: 'not-allowed' } : {
>
<span>Continue</span>
<ArrowLeft size={22} style={{ transform: 'rotate(180deg)' }} />
</button>
<p className="auth-footer">
Already have an account?{' '}
<button
onClick={() => !accountCreationBlocked && setAuthMode('login')}
className="link-btn"
disabled={accountCreationBlocked}
style={accountCreationBlocked ? { opacity: 0.5, cursor: 'not-allowed' } :
>
Sign in
</button>
</p>
</div>
)}
{/* Terms of Service */}
{authMode === 'tos' && (
<div className="auth-content">
<h2 className="auth-heading">Terms of Service</h2>
<p className="auth-subheading">Please read and accept our terms</p>
<div className="tos-container">
<div className="tos-rules">
{TOS_RULES.map((rule, index) => (
<div key={index} className="tos-rule">
<Check size={20} className="tos-check" />
<span className="tos-text">{rule}</span>
</div>
))}
</div>
<div className="tos-checkbox" onClick={() => setTosAccepted(!tosAccepted)}>
<input
type="checkbox"
checked={tosAccepted}
onChange={(e) => setTosAccepted(e.target.checked)}
/>
</div>
</div>
<label>I agree to the Terms of Service</label>
<button onClick={handleAcceptTOS} className="modern-btn primary">
<span>Accept & Continue</span>
<ArrowLeft size={22} style={{ transform: 'rotate(180deg)' }} />
</button>
<p className="auth-footer">
<button onClick={() => setAuthMode('signup')} className="link-btn">
← Back
</button>
</p>
</div>
)}
{/* Age Verification */}
{authMode === 'age' && (
<div className="auth-content">
<h2 className="auth-heading">Age Verification</h2>
<p className="auth-subheading">Please confirm your age</p>
<div className="modern-input-group">
<div className="input-wrapper">
<Users size={22} className="input-icon" />
<input
type="number"
placeholder="Your age"
value={age}
onChange={(e) => setAge(e.target.value)}
className="modern-input"
min="1"
max="120"
/>
</div>
</div>
<button onClick={handleCompleteSignup} className="modern-btn primary">
<span>Create Account</span>
<Check size={22} />
</button>
<p className="auth-footer">
<button onClick={() => setAuthMode('tos')} className="link-btn">
← Back
</button>
</p>
</div>
)}
</div>
</div>
)}
{/* Home Page */}
{currentPage === 'home' && user && (
<>
<nav className="top-nav">
<div className="nav-brand">Applify</div>
<div className="nav-actions">
{user.isAdmin && (
<button onClick={() => setShowAdminPanel(true)} className="nav-btn admin-btn"
<Shield size={20} />
AP
</button>
)}
<button onClick={() => setShowNotifications(!showNotifications)} className="nav
<Bell size={20} />
{notifications.filter(n => !n.read).length > 0 && (
<span>{notifications.filter(n => !n.read).length}</span>
)}
</button>
<div className="profile-dropdown-container">
<button
onClick={() => setShowProfileDropdown(!showProfileDropdown)}
className="profile-circle"
title={user.username}
>
{user.username.charAt(0).toUpperCase()}
</button>
{showProfileDropdown && (
<div className="profile-dropdown">
<div className="dropdown-header">
<div className="dropdown-avatar">
{user.username.charAt(0).toUpperCase()}
</div>
<div className="dropdown-info">
<div className="dropdown-username">{user.username}</div>
<div className="dropdown-email">{user.email}</div>
</div>
</div>
<div className="dropdown-divider"></div>
<button
onClick={() => {
setShowProfileDropdown(false);
handleLogout();
}}
className="dropdown-logout-btn"
>
<LogOut size={18} />
Logout
</button>
</div>
)}
</div>
</div>
</nav>
<div className="home-page">
{currentTab === 'home' && (
<div className="video-grid">
{videos.filter(v => v.type !== 'short').length === 0 ? (
<div className="empty-state">
<div className="empty-icon"> </div>
<h2>No videos yet</h2>
<p>Start creating amazing content!</p>
{user.isAdmin && (
<div style={{ marginTop: '1.5rem' }}>
<button
onClick={() => setShowAdminPanel(true)}
className="admin-access-btn"
>
</button>
</div>
Open Admin Panel
)}
</div>
) : (
<>
{videos.filter(v => v.type !== 'short').map((video, index) => (
<div key={video.id} className="video-card" onClick={() => openVideoPlay
<div className="video-thumbnail">
<img src={video.thumbnail} alt={video.title} />
<div className="video-duration">{formatTime(video.duration)}</div>
<div className="play-overlay">
<Play size={40} />
</div>
</div>
<div className="video-info">
<img src={video.authorAvatar} alt={video.author} className="author-
<div className="video-details">
<h3 className="video-title">{video.title}</h3>
<p className="video-author">{video.author}</p>
<p className="video-stats">{video.views} views • {new Date(video.
</div>
</div>
</div>
))}
</>
)}
</div>
)}
{currentTab === 'shorts' && (
<div className="shorts-grid">
{videos.filter(v => v.type === 'short').length === 0 ? (
<div className="empty-state">
<div className="empty-icon"> </div>
<h2>No shorts yet</h2>
<p>Create your first short video!</p>
</div>
) : (
<>
{videos.filter(v => v.type === 'short').map((video) => (
<div key={video.id} className="short-card" onClick={() => openVideoPlay
<div className="short-thumbnail">
<img src={video.thumbnail} alt={video.title} />
<div className="play-overlay">
<Play size={50} />
</div>
</div>
<div className="short-info">
<h4>{video.title}</h4>
<p>{video.views} views</p>
</div>
</div>
))}
</>
)}
</div>
)}
</div>
{/* Bottom Navigation */}
<div className="bottom-nav">
<button
className={`nav-item ${currentTab === 'home' ? 'active' : ''}`}
onClick={() => setCurrentTab('home')}
>
<Home size={24} />
<span>Home</span>
</button>
<button
className="upload-btn"
onClick={() => setShowUploadPage(true)}
>
<Plus size={28} />
</button>
<button
className={`nav-item ${currentTab === 'shorts' ? 'active' : ''}`}
onClick={() => setCurrentTab('shorts')}
>
<Film size={24} />
<span>Shorts</span>
</button>
</div>
</>
)}
{/* Upload Page */}
{showUploadPage && user && (
<div className="upload-page">
<div className="upload-header">
<button onClick={cancelUpload} className="back-btn">
<ArrowLeft size={24} />
</button>
<h2>Upload {currentTab === 'shorts' ? 'Short' : 'Video'}</h2>
<div></div>
</div>
<div className="upload-content">
<div className="upload-section">
<label className="upload-label">Select Video</label>
<input
type="file"
accept="video/*"
onChange={handleVideoSelect}
className="file-input"
id="video-upload"
/>
<label htmlFor="video-upload" className="upload-box">
{uploadedVideoFile ? (
<div className="file-selected">
<Video size={40} />
<p>{uploadedVideoFile.name}</p>
<span>{(uploadedVideoFile.size / (1024 * 1024)).toFixed(2)} MB</span>
</div>
) : (
<div className="upload-prompt">
<Video size={50} />
<p>Click to select video</p>
<span>Max 500MB</span>
</div>
)}
</label>
</div>
<div className="upload-section">
<label className="upload-label">Thumbnail</label>
<div className="thumbnail-options">
<input
type="file"
accept="image/*"
onChange={handleThumbnailSelect}
className="file-input"
id="thumbnail-upload"
/>
<label htmlFor="thumbnail-upload" className="thumbnail-btn">
<Image size={24} />
Photos
</label>
<button onClick={startCameraCapture} className="thumbnail-btn camera-btn">
<Camera size={24} />
Camera
</button>
</div>
{uploadThumbnail && (
<div className="thumbnail-preview">
<img src={uploadThumbnail} alt="Thumbnail" />
<button onClick={() => setUploadThumbnail('')} className="remove-thumbnail"
<X size={20} />
</button>
</div>
)}
</div>
<div className="upload-section">
<label className="upload-label">Title *</label>
<input
type="text"
value={uploadTitle}
onChange={(e) => setUploadTitle(e.target.value)}
placeholder="Enter video title..."
className="title-input"
maxLength="100"
/>
</div>
<div className="upload-section">
<label className="upload-label">Description (Optional)</label>
<textarea
value={uploadDescription}
onChange={(e) => setUploadDescription(e.target.value)}
placeholder="Tell viewers about your video..."
className="description-input"
rows="4"
maxLength="500"
/>
</div>
<button
onClick={publishVideo}
className="publish-btn"
disabled={!uploadedVideoFile || !uploadTitle || !uploadThumbnail}
>
<Upload size={20} />
Publish Video
</button>
</div>
</div>
)}
{/* Video Player */}
{currentlyPlayingVideo && (
<div className="video-player-page">
<div className="player-header">
<button onClick={closeVideoPlayer} className="back-btn">
<ArrowLeft size={24} />
</button>
<h3>{currentlyPlayingVideo.title}</h3>
</div>
<div
ref={videoContainerRef}
className={`video-container ${isFullscreen ? 'fullscreen' : ''}`}
onClick={handleVideoClick}
onMouseMove={handleVideoInteraction}
>
<video
ref={videoRef}
src={currentlyPlayingVideo.videoUrl}
onTimeUpdate={handleTimeUpdate}
onLoadedMetadata={(e) => setVideoDuration(e.target.duration)}
onEnded={() => setIsPlaying(false)}
className="video-player"
/>
{/* Video Title Overlay */}
{showVideoControls && (
<div className="video-title-overlay">
{currentlyPlayingVideo.title}
</div>
)}
{/* Mute Button */}
{showVideoControls && (
<button onClick={toggleMute} className="mute-btn">
{isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
</button>
)}
{/* Play/Pause Button */}
{showVideoControls && (
<button onClick={togglePlay} className="play-pause-btn">
{isPlaying ? <Pause size={60} /> : <Play size={60} />}
</button>
)}
{/* Bottom Controls */}
{showVideoControls && (
<div className="video-controls-bottom">
<input
type="range"
min="0"
max="100"
value={videoProgress}
onChange={handleProgressChange}
className="progress-bar"
/>
<div className="controls-row">
<div className="time-display">
<span>{formatTime(currentTime)}</span>
<span> / </span>
<span>{formatTime(videoDuration)}</span>
</div>
<button onClick={toggleFullscreen} className="fullscreen-btn">
{isFullscreen ? <Minimize size={20} /> : <Maximize size={20} />}
</button>
</div>
</div>
)}
</div>
{/* Video Details */}
<div className="player-details">
<div className="author-section">
<img src={currentlyPlayingVideo.authorAvatar} alt={currentlyPlayingVideo.author
<div className="author-info">
<h4>{currentlyPlayingVideo.author}</h4>
<p>{currentlyPlayingVideo.views} views • {new Date(currentlyPlayingVideo.uplo
</div>
</div>
{currentlyPlayingVideo.description && (
<p className="video-description">{currentlyPlayingVideo.description}</p>
)}
</div>
</div>
)}
{/* Success Notification */}
{showSuccessNotification && uploadedVideo && (
<div className="success-notification">
<Check size={24} />
<span>Uploaded successfully!</span>
<button onClick={() => openVideoPlayer(uploadedVideo)} className="view-video-btn">
View Video
</button>
</div>
)}
{/* Camera Capture Canvas (hidden) */}
<canvas ref={canvasRef} style={{ display: 'none' }} />
{/* Admin Panel Modal */}
{showAdminPanel && user?.isAdmin && (
<div className="admin-modal" onClick={() => setShowAdminPanel(false)}>
<div className="admin-panel" onClick={(e) => e.stopPropagation()}>
<div className="admin-header">
<div className="admin-title">
<Shield size={32} />
Admin Panel
</div>
<button onClick={() => setShowAdminPanel(false)} className="close-btn">
<X size={24} />
</button>
</div>
<div className="admin-tabs">
<button
className={`admin-tab ${adminTab === 'accounts' ? 'active' : ''}`}
onClick={() => setAdminTab('accounts')}
>
Accounts
</button>
<button
className={`admin-tab ${adminTab === 'videos' ? 'active' : ''}`}
onClick={() => setAdminTab('videos')}
>
Videos
</button>
</div>
<div className="admin-content">
{adminTab === 'accounts' && (
<>
<div className="admin-search">
<input
type="text"
placeholder=" Search accounts by username or email..."
value={adminAccountSearch}
onChange={(e) => setAdminAccountSearch(e.target.value)}
className="search-input"
/>
</div>
<div className="account-list">
{searchAccounts().map(account => (
<div
key={account.email}
className={`account-card ${account.isBanned ? 'banned' : ''} ${accoun
>
<div className="account-info">
<img src={account.profileImage} alt={account.username} className="a
<div className="account-details">
<div className="account-username">
{account.username}
{account.isOfficial && (
<span className="verified-badge" title="Verified Official">✓<
)}
</div>
<div className="account-email">{account.email}</div>
{(account.isBanned || account.isDeleted) && (
<div className="account-password">
Password: <span className="password-value">{account.passwo
</div>
)}
{account.isDeleted && (
<div className="status-badge deleted-badge"> DELETED</div>
)}
{account.isBanned && !account.isDeleted && (
<div className="status-badge banned-badge">
{account.banType === 'permanent' ? 'BANNED' : 'SUSPENDED'}
{account.banType === 'temporary' && account.banEndDate && (
<span className="ban-expiry">
{' '}· Expires {new Date(account.banEndDate).toLocaleDate
</span>
)}
</div>
)}
{(account.isBanned || account.isDeleted) && account.banReason &&
<div className="ban-reason-display">
Reason: {account.banReason}
</div>
)}
</div>
</div>
{account.email !== user.email && (
<div className="account-actions">
<button
onClick={() => openUsernameModal(account)}
className="change-username-btn"
>
Username
</button>
<button
onClick={() => banAccount(account.email)}
className={`ban-btn ${account.isBanned || account.isDeleted ? '
>
{account.isBanned || account.isDeleted ? 'Unban' : 'Ban'}
</button>
<button
onClick={() => deleteAccount(account.email)}
className="delete-btn"
disabled={account.isDeleted}
>
</button>
</div>
{account.isDeleted ? 'Deleted' : 'Delete'}
)}
</div>
))}
</div>
</>
)}
{adminTab === 'videos' && (
<>
<div className="admin-search">
<input
type="text"
placeholder=" Search videos by title or creator..."
value={adminVideoSearch}
onChange={(e) => setAdminVideoSearch(e.target.value)}
className="search-input"
/>
</div>
<div className="video-list">
{searchVideos().length === 0 ? (
<div className="empty-state">
<p>No videos found</p>
</div>
) : (
searchVideos().map(video => (
<div key={video.id} className="video-card">
<div className="video-info">
<div className="video-details">
<div className="video-title">{video.title}</div>
<div className="video-author">by @{video.author}</div>
</div>
</div>
<div className="video-actions">
<button
onClick={() => banVideo(video.id)}
className="remove-btn"
>
Ban Video
</button>
</div>
</div>
))
)}
</div>
</>
)}
</div>
</div>
</div>
)}
{/* Change Username Modal */}
{showUsernameModal && selectedAccountToEdit && (
<div className="admin-modal" onClick={() => {
setShowUsernameModal(false);
setSelectedAccountToEdit(null);
setNewUsernameValue('');
}}>
<div className="username-modal" onClick={(e) => e.stopPropagation()}>
<div className="admin-header">
<div className="admin-title">
<Users size={28} />
Change Username
</div>
<button onClick={() => {
setShowUsernameModal(false);
setSelectedAccountToEdit(null);
setNewUsernameValue('');
}} className="close-btn">
<X size={24} />
</button>
</div>
<div className="username-modal-content">
<div className="current-account-info">
<img src={selectedAccountToEdit.profileImage} alt={selectedAccountToEdit.user
<div>
<div className="account-username">{selectedAccountToEdit.username}</div>
<div className="account-email">{selectedAccountToEdit.email}</div>
</div>
</div>
<div className="username-change-section">
<label className="username-label">New Username:</label>
<input
type="text"
value={newUsernameValue}
onChange={(e) => setNewUsernameValue(e.target.value)}
className="username-input"
placeholder="Enter new username..."
minLength="3"
/>
</div>
<p className="username-hint">Minimum 3 characters • Must be unique</p>
<button onClick={changeUsername} className="save-username-btn">
<Check size={20} />
Save Username
</button>
</div>
</div>
</div>
)}
{/* Ban Duration Modal */}
{showBanModal && selectedAccountToBan && (
<div className="admin-modal" onClick={() => {
setShowBanModal(false);
setSelectedAccountToBan(null);
setBanDuration('permanent');
setCustomDuration('');
setBanReason('');
}}>
<div className="ban-modal" onClick={(e) => e.stopPropagation()}>
<div className="admin-header">
<div className="admin-title">
<Shield size={28} />
Ban Account
</div>
<button onClick={() => {
setShowBanModal(false);
setSelectedAccountToBan(null);
}} className="close-btn">
<X size={24} />
</button>
</div>
<div className="ban-modal-content">
<div className="ban-target">
<img src={selectedAccountToBan.profileImage} alt={selectedAccountToBan.userna
<div>
<div className="account-username">{selectedAccountToBan.username}</div>
<div className="account-email">{selectedAccountToBan.email}</div>
</div>
</div>
<div className="ban-section">
<h3>Ban Duration</h3>
<div className="ban-options">
<label className={`ban-option ${banDuration === 'permanent' ? 'selected' :
<input
type="radio"
name="banDuration"
value="permanent"
checked={banDuration === 'permanent'}
onChange={(e) => setBanDuration(e.target.value)}
/>
<div className="option-content">
<div className="option-title"> Permanent Ban</div>
<div className="option-desc">Account will be banned forever</div>
</div>
</label>
<label className={`ban-option ${banDuration === '1' ? 'selected' : ''}`}>
<input
type="radio"
name="banDuration"
value="1"
checked={banDuration === '1'}
onChange={(e) => setBanDuration(e.target.value)}
/>
<div className="option-content">
<div className="option-title"> 1 Day Suspension</div>
<div className="option-desc">Account suspended for 24 hours</div>
</div>
</label>
<label className={`ban-option ${banDuration === '7' ? 'selected' : ''}`}>
<input
type="radio"
name="banDuration"
value="7"
checked={banDuration === '7'}
onChange={(e) => setBanDuration(e.target.value)}
/>
<div className="option-content">
<div className="option-title"> 7 Days Suspension</div>
<div className="option-desc">Account suspended for 1 week</div>
</div>
</label>
<label className={`ban-option ${banDuration === '30' ? 'selected' : ''}`}>
<input
type="radio"
name="banDuration"
value="30"
checked={banDuration === '30'}
onChange={(e) => setBanDuration(e.target.value)}
/>
<div className="option-content">
<div className="option-title"> 30 Days Suspension</div>
<div className="option-desc">Account suspended for 1 month</div>
</div>
</label>
<label className={`ban-option ${banDuration === 'custom' ? 'selected' : ''}
<input
type="radio"
name="banDuration"
value="custom"
checked={banDuration === 'custom'}
onChange={(e) => setBanDuration(e.target.value)}
/>
<div className="option-content">
<div className="option-title"> Custom Duration</div>
{banDuration === 'custom' && (
<input
type="number"
placeholder="Number of days"
value={customDuration}
onChange={(e) => setCustomDuration(e.target.value)}
className="custom-duration-input"
min="1"
max="365"
/>
)}
</div>
</label>
</div>
</div>
<div className="ban-section">
<h3>Ban Reason (Optional)</h3>
<textarea
placeholder="Enter reason for ban..."
value={banReason}
onChange={(e) => setBanReason(e.target.value)}
className="ban-reason-input"
rows="3"
/>
</div>
<button onClick={executeBan} className="execute-ban-btn">
Execute Ban
</button>
</div>
</div>
</div>
)}
{/* Ban Popup Modal */}
{showBanPopup && bannedAccountInfo && (
<div className="ban-popup-overlay">
<div className="ban-popup-modal">
<div className="ban-popup-header">
{bannedAccountInfo.type === 'deleted' ? (
<>
<div className="ban-icon deleted-icon"> </div>
<h2>Account Deleted</h2>
</>
) : bannedAccountInfo.type === 'permanent' ? (
<>
<div className="ban-icon permanent-ban-icon"> </div>
<h2>Account Permanently Banned</h2>
</>
) : (
<>
</>
<div className="ban-icon suspended-icon"> </div>
<h2>Account Suspended</h2>
)}
</div>
<div className="ban-popup-content">
<div className="ban-account-info">
<p className="banned-username">@{bannedAccountInfo.username}</p>
</div>
{bannedAccountInfo.type === 'deleted' ? (
<>
<div className="ban-message">
<p>This account has been <strong>permanently deleted</strong> by an admin
<p>You cannot access this account anymore.</p>
</div>
{bypassAttempts >= 2 && (
<div className="bypass-warning">
<strong> </div>
Warning:</strong> Multiple login attempts detected. This acc
)}
</>
) : bannedAccountInfo.type === 'permanent' ? (
<>
<div className="ban-message">
<p>This account has been <strong>permanently banned</strong> and cannot b
</div>
<div className="ban-details">
<div className="ban-detail-row">
<span className="detail-label">Reason:</span>
<span className="detail-value">{bannedAccountInfo.reason}</span>
</div>
{bannedAccountInfo.banDate && (
<div className="ban-detail-row">
<span className="detail-label">Ban Date:</span>
<span className="detail-value">{new Date(bannedAccountInfo.banDate).t
</div>
)}
</div>
{bypassAttempts >= 2 && (
<div className="bypass-warning">
<strong> </div>
Warning:</strong> Multiple bypass attempts detected. Your ba
)}
</>
) : (
<>
<div className="ban-message">
<p>This account has been <strong>temporarily suspended</strong>.</p>
</div>
<div className="ban-details">
<div className="ban-detail-row">
<span className="detail-label">Suspended for:</span>
<span className="detail-value highlight">{bannedAccountInfo.daysLeft} d
</div>
<div className="ban-detail-row">
<span className="detail-label">Ban expires:</span>
<span className="detail-value">{new Date(bannedAccountInfo.banEndDate).
</div>
<div className="ban-detail-row">
<span className="detail-label">Reason:</span>
<span className="detail-value">{bannedAccountInfo.reason}</span>
</div>
{bannedAccountInfo.banDate && (
<div className="ban-detail-row">
<span className="detail-label">Ban Date:</span>
<span className="detail-value">{new Date(bannedAccountInfo.banDate).t
</div>
)}
</div>
{bypassAttempts >= 2 && (
<div className="bypass-warning">
<strong> Final Warning:</strong> Your suspension has been upgraded to
</div>
)}
</>
)}
</div>
<div className="ban-popup-footer">
<button
onClick={() => {
setShowBanPopup(false);
setBannedAccountInfo(null);
setUsername('');
setPassword('');
// Don't reset accountCreationBlocked - keep signup disabled
}}
className="close-ban-popup-btn"
>
Close
</button>
</div>
</div>
</div>
)}
</div>
);
}
