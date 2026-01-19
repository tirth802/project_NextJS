

const Dashboard = () => {

   return (
    <div className="p-10 text-black">
      <h1 className="text-3xl font-bold mb-4">User Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <p className="text-lg">Welcome back, User!</p>
        <div className="mt-4 p-4 bg-blue-50 text-blue-700 rounded border border-blue-100">
          This is a protected task area. Only logged-in users can see this.
        </div>
      </div>
    </div>
  )
}

export default Dashboard