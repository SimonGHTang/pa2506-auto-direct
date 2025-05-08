// Description: This is a simple profile page component that displays user information and allows for editing the account.
import React, { useState } from "react";
import Cookies from 'js-cookie';

const ProfilePage = () =>  {
	const [profileData, setProfileData] = useState(async () => {
		try {
			const token = Cookies.get("auto-direct-token");
			const response = await fetch('http://localhost:3000/user/profile', {
				method: 'GET',
				headers: {
					'Authorization': token,
				},
			});

			const result = await response.json()
			console.log(result); // plox delete this before handover
			// setProfileData(result.user);
			return result.user;
		} catch (error) {
			console.error('Error requesting profile data:', error);
		}

		return null;
	});
	
	return (
		<div className="min-h-screen pt-24 px-4 bg-white">
			<div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden">
				<div className="flex flex-col md:flex-row">
					{/* Sidebar Profile Image and Edit */}
					<div className="md:w-1/3 bg-blue-100 flex flex-col items-center justify-center p-6">
						<div className="w-28 h-28 bg-gray-200 border-2 border-blue-600 rounded-full flex items-center justify-center text-sm text-gray-600 font-medium mb-4">
              Photo
						</div>
						<button className="px-4 py-2 text-sm bg-blue-700 text-white rounded hover:bg-blue-800 transition">
              Edit Account
						</button>
					</div>

					{/* Main Content: Account Info */}
					<div className="md:w-2/3 p-8">
						<h2 className="text-2xl font-bold text-blue-800 mb-6">
              Account Information
						</h2>
						<div className="space-y-4">
							<div>
								<span className="block text-sm font-medium text-gray-500">
                  First Name
								</span>
								<p className="text-lg text-gray-800">John</p>
							</div>
							<div>
								<span className="block text-sm font-medium text-gray-500">
                  Last Name
								</span>
								<p className="text-lg text-gray-800">Doe</p>
							</div>
							<div>
								<span className="block text-sm font-medium text-gray-500">
                  Suburb / Postcode
								</span>
								<p className="text-lg text-gray-800">Parramatta 2150</p>
							</div>
							<div>
								<span className="block text-sm font-medium text-gray-500">
                  Email Address
								</span>
								<p className="text-lg text-gray-800">user@example.com</p>
							</div>
							<div>
								<span className="block text-sm font-medium text-gray-500">
                  Phone Number
								</span>
								<p className="text-lg text-gray-800">+61 412 345 678</p>
							</div>
							<div>
								<span className="block text-sm font-medium text-gray-500">
                  Bank Details
								</span>
								<p className="text-lg text-gray-800">
                  BSB: 123-456, Account: 12345678
								</p>
							</div>
							<div>
								<button className="text-red-600 text-sm font-medium hover:underline">
                  Remove this account
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProfilePage;
