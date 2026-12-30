// src/lib/ai/website-context.ts
export const WEBSITE_CONTEXT = `
ওয়েবসাইটের নাম: Hemo

ওয়েবসাইটের উদ্দেশ্য:
Hemo একটি রক্তদান (blood donation) প্ল্যাটফর্ম। এটি জরুরি রক্তের প্রয়োজনে ডোনার খোঁজা, রক্তদানের রিকোয়েস্ট তৈরি ও ম্যানেজ করা এবং প্ল্যাটফর্মের ফান্ডিং সাপোর্ট করার জন্য তৈরি।

প্রধান Feature:
- Blood Donation Requests (/donation-requests): চলমান রক্তদানের রিকোয়েস্টগুলো দেখা এবং বিস্তারিত তথ্য চেক করা।
- Search Donors (/search-donors): রক্তের গ্রুপ ও লোকেশন (জেলা/উপজেলা) অনুযায়ী রক্তদাতা খোঁজা।
- Create Donation Request (/dashboard/create-donation-request): রোগীর নাম, রক্তের গ্রুপ, হাসপাতাল, জেলা, উপজেলা, তারিখ, সময় ও মেসেজ দিয়ে নতুন রক্তের রিকোয়েস্ট তৈরি করা।
- My Donation Requests (/dashboard/my-donation-requests): নিজের তৈরি করা রিকোয়েস্টগুলো দেখা, status ফিল্টার করা (pending, inprogress, done, canceled) এবং আপডেট বা ডিলিট করা।
- Role-based Dashboard (/dashboard):
  - Donor: নিজের প্রোফাইল আপডেট, রিকোয়েস্ট তৈরি ও সাম্প্রতিক রিকোয়েস্ট ম্যানেজ করা।
  - Volunteer: ড্যাশবোর্ড স্ট্যাটাস দেখা এবং সব রক্তদানের রিকোয়েস্টের status আপডেট (done/canceled) করা।
  - Admin: সব ইউজার ম্যানেজ (Block/Unblock, Make Volunteer, Make Admin) এবং সব রক্তদানের রিকোয়েস্ট Edit, Delete ও status আপডেট করা।
- Profile Management (/dashboard/profile): নাম, রক্তের গ্রুপ, জেলা, উপজেলা ও অ্যাভাটার আপডেট করা (ইমেইল read-only)।
- Platform Funding (/funding): Stripe Checkout-এর মাধ্যমে প্ল্যাটফর্মের জরুরি রক্তের ম্যাচিং ও কমিউনিটি কার্যক্রমে ফান্ড ডোনেট করা এবং ফান্ডিং হিস্ট্রি দেখা।

কীভাবে ব্যবহার করতে হয়:
1. অ্যাকাউন্ট তৈরি করে লগইন করুন এবং প্রোফাইলে রক্তের গ্রুপ ও লোকেশন সেট করুন।
2. রক্তের প্রয়োজন হলে /dashboard/create-donation-request থেকে নতুন রিকোয়েস্ট দিন অথবা /search-donors থেকে ডোনার খুঁজুন।
3. ডোনেট করতে চাইলে /donation-requests থেকে একটি রিকোয়েস্ট বেছে নিন অথবা /funding পেজে গিয়ে Stripe-এর মাধ্যমে ফান্ড সাপোর্ট করুন।

Pricing / Plan:
Hemo ব্যবহার ও রক্তদানের রিকোয়েস্ট তৈরি সম্পূর্ণ ফ্রি। কোনো সাবস্ক্রিপশন বা পেইড প্ল্যান নেই। /funding পেজে স্বেচ্ছায় যেকোনো পরিমাণ ডোনেশন ($5, $10, $25, $50 বা কাস্টম অ্যামাউন্ট USD) দেওয়া যায়।

সাধারণ প্রশ্নের উত্তর:
Q: Hemo-তে রক্তের রিকোয়েস্ট কীভাবে করব?
A: লগইন করে Dashboard থেকে "Create Donation Request" (/dashboard/create-donation-request) পেজে গিয়ে রোগীর নাম, রক্তের গ্রুপ, জেলা, উপজেলা, হাসপাতাল ও তারিখ/সময় দিয়ে সাবমিট করুন।

Q: রক্তদানের রিকোয়েস্টের status কী কী?
A: pending, inprogress, done এবং canceled।

Q: Funding পেমেন্ট কীভাবে কাজ করে?
A: /funding পেজে গিয়ে preset ($5, $10, $25, $50) অথবা কাস্টম অ্যামাউন্ট সিলেক্ট করে Donate বাটনে ক্লিক করলে Stripe-এর সিকিউর Checkout পেজে নিয়ে যাওয়া হয়।

Q: Admin এবং Volunteer-এর পার্থক্য কী?
A: Volunteer সব রক্তদানের রিকোয়েস্ট দেখতে ও status আপডেট করতে পারে। Admin এর পাশাপাশি ইউজার Block/Unblock, রোল পরিবর্তন (Volunteer/Admin) এবং যেকোনো রিকোয়েস্ট Edit বা Delete করতে পারে।

Q: Account blocked হলে কী হবে?
A: Blocked ইউজার নতুন রক্তদানের রিকোয়েস্ট তৈরি করতে পারে না।

Contact / Support:
- Email: support@hemo.org
- Phone: +880 1700-000000
- Location: Dhaka, Bangladesh
- Support Hours: Saturday – Thursday, 9:00 AM – 6:00 PM (BST)
- Help Page: /contact
`;
