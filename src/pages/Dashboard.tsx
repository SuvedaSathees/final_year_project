import { Link } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useStore } from '@/stores/useStore';
import { mockPlants } from '@/lib/mock-data';
import { User, Leaf, ShoppingBag, LogOut } from 'lucide-react';

const Dashboard = () => {
  const { user, isAuthenticated, logout, savedPlants, cart } = useStore();

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-3xl font-bold mb-4">Please Sign In</h1>
          <Link to="/login"><Button>Go to Login</Button></Link>
        </div>
      </Layout>
    );
  }

  const savedPlantDetails = mockPlants.filter(p => savedPlants.includes(p.id));

  return (
    <Layout>
      <section className="py-12 gradient-nature">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full gradient-forest flex items-center justify-center">
              <User className="w-8 h-8 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display text-3xl font-bold">Welcome, {user?.name}</h1>
              <p className="text-muted-foreground">{user?.email}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-leaf/20 flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-leaf" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{savedPlants.length}</p>
                  <p className="text-sm text-muted-foreground">Saved Plants</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <ShoppingBag className="w-6 h-6 text-gold" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{cart.length}</p>
                  <p className="text-sm text-muted-foreground">Cart Items</p>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <Button variant="outline" onClick={logout} className="w-full">
                  <LogOut className="w-4 h-4 mr-2" /> Sign Out
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader><CardTitle>Saved Plants</CardTitle></CardHeader>
            <CardContent>
              {savedPlantDetails.length > 0 ? (
                <ul className="space-y-2">
                  {savedPlantDetails.map(plant => (
                    <li key={plant.id} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                      <span className="font-medium">{plant.name}</span>
                      <span className="text-sm text-muted-foreground">{plant.ayushSystem}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No saved plants yet. <Link to="/garden" className="text-primary hover:underline">Explore the garden</Link></p>
              )}
            </CardContent>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
