import requests
import sys
import json
from datetime import datetime

class GhanaDataBundleAPITester:
    def __init__(self, base_url="https://databundles.preview.emergentagent.com/api"):
        self.base_url = base_url
        self.token = None
        self.tests_run = 0
        self.tests_passed = 0
        self.bundle_id = None
        self.transaction_id = None

    def run_test(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Run a single API test"""
        url = f"{self.base_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if self.token:
            test_headers['Authorization'] = f'Bearer {self.token}'
        
        if headers:
            test_headers.update(headers)

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'PATCH':
                response = requests.patch(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"   Response: {json.dumps(response_data, indent=2)[:200]}...")
                    return True, response_data
                except:
                    return True, {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                try:
                    error_data = response.json()
                    print(f"   Error: {error_data}")
                except:
                    print(f"   Error: {response.text}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_admin_login(self):
        """Test admin login"""
        success, response = self.run_test(
            "Admin Login",
            "POST",
            "auth/login",
            200,
            data={"username": "abdul", "password": "abdul534"}
        )
        if success and 'token' in response:
            self.token = response['token']
            print(f"   Token obtained: {self.token[:20]}...")
            return True
        return False

    def test_auth_verify(self):
        """Test token verification"""
        success, _ = self.run_test(
            "Verify Token",
            "GET",
            "auth/verify",
            200
        )
        return success

    def test_get_bundles(self):
        """Test getting all bundles"""
        success, response = self.run_test(
            "Get All Bundles",
            "GET",
            "bundles",
            200
        )
        return success, response

    def test_get_bundles_by_network(self):
        """Test getting bundles by network"""
        success, response = self.run_test(
            "Get MTN Bundles",
            "GET",
            "bundles?network=mtn&enabled_only=true",
            200
        )
        return success, response

    def test_create_bundle(self):
        """Test creating a new bundle"""
        bundle_data = {
            "network": "mtn",
            "data_size": "20GB",
            "price": 50.0,
            "validity": "30 days",
            "enabled": True
        }
        success, response = self.run_test(
            "Create Bundle",
            "POST",
            "bundles",
            200,
            data=bundle_data
        )
        if success and 'id' in response:
            self.bundle_id = response['id']
            print(f"   Bundle created with ID: {self.bundle_id}")
        return success

    def test_update_bundle(self):
        """Test updating a bundle"""
        if not self.bundle_id:
            print("❌ No bundle ID available for update test")
            return False
            
        update_data = {
            "price": 55.0,
            "enabled": False
        }
        success, _ = self.run_test(
            "Update Bundle",
            "PATCH",
            f"bundles/{self.bundle_id}",
            200,
            data=update_data
        )
        return success

    def test_create_transaction(self):
        """Test creating a transaction"""
        # First get a bundle to use
        success, bundles = self.test_get_bundles_by_network()
        if not success or not bundles:
            print("❌ No bundles available for transaction test")
            return False
            
        bundle_id = bundles[0]['id']
        transaction_data = {
            "bundle_id": bundle_id,
            "phone_number": "0241234567",
            "payment_method": "mtn_momo"
        }
        
        success, response = self.run_test(
            "Create Transaction",
            "POST",
            "transactions",
            200,
            data=transaction_data
        )
        if success and 'id' in response:
            self.transaction_id = response['id']
            print(f"   Transaction created with ID: {self.transaction_id}")
        return success

    def test_get_transactions(self):
        """Test getting transactions"""
        success, _ = self.run_test(
            "Get Transactions",
            "GET",
            "transactions",
            200
        )
        return success

    def test_update_transaction_status(self):
        """Test updating transaction status"""
        if not self.transaction_id:
            print("❌ No transaction ID available for status update test")
            return False
            
        update_data = {"status": "completed"}
        success, _ = self.run_test(
            "Update Transaction Status",
            "PATCH",
            f"transactions/{self.transaction_id}",
            200,
            data=update_data
        )
        return success

    def test_dashboard_stats(self):
        """Test getting dashboard statistics"""
        success, _ = self.run_test(
            "Get Dashboard Stats",
            "GET",
            "dashboard/stats",
            200
        )
        return success

    def test_get_settings(self):
        """Test getting settings"""
        success, _ = self.run_test(
            "Get Settings",
            "GET",
            "settings",
            200
        )
        return success

    def test_update_settings(self):
        """Test updating settings"""
        settings_data = {
            "support_phone": "+233 24 123 4567",
            "notice": "Test notice updated"
        }
        success, _ = self.run_test(
            "Update Settings",
            "PATCH",
            "settings",
            200,
            data=settings_data
        )
        return success

    def cleanup_test_data(self):
        """Clean up test data"""
        if self.bundle_id:
            print(f"\n🧹 Cleaning up test bundle: {self.bundle_id}")
            self.run_test(
                "Delete Test Bundle",
                "DELETE",
                f"bundles/{self.bundle_id}",
                200
            )

def main():
    print("🚀 Starting Ghana Data Bundle Store API Tests")
    print("=" * 60)
    
    tester = GhanaDataBundleAPITester()
    
    # Test sequence
    tests = [
        # Public endpoints
        ("Get All Bundles (Public)", tester.test_get_bundles),
        ("Get MTN Bundles (Public)", tester.test_get_bundles_by_network),
        ("Get Settings (Public)", tester.test_get_settings),
        
        # Authentication
        ("Admin Login", tester.test_admin_login),
        ("Verify Token", tester.test_auth_verify),
        
        # Protected endpoints
        ("Dashboard Stats", tester.test_dashboard_stats),
        ("Get Transactions", tester.test_get_transactions),
        ("Create Bundle", tester.test_create_bundle),
        ("Update Bundle", tester.test_update_bundle),
        ("Update Settings", tester.test_update_settings),
        
        # Transaction flow
        ("Create Transaction", tester.test_create_transaction),
        ("Update Transaction Status", tester.test_update_transaction_status),
    ]
    
    failed_tests = []
    
    for test_name, test_func in tests:
        try:
            success = test_func()
            if not success:
                failed_tests.append(test_name)
        except Exception as e:
            print(f"❌ {test_name} - Exception: {str(e)}")
            failed_tests.append(test_name)
    
    # Cleanup
    tester.cleanup_test_data()
    
    # Print results
    print("\n" + "=" * 60)
    print("📊 TEST RESULTS")
    print("=" * 60)
    print(f"Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    if failed_tests:
        print(f"\n❌ Failed tests ({len(failed_tests)}):")
        for test in failed_tests:
            print(f"   - {test}")
    else:
        print("\n✅ All tests passed!")
    
    return 0 if len(failed_tests) == 0 else 1

if __name__ == "__main__":
    sys.exit(main())