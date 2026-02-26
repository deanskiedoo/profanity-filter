import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import ProfileTestForm from './Profile/ProfileTestForm';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <div className="p-6 max-w-3xl mx-auto">
                <ProfileTestForm/>
            </div>
        </AuthenticatedLayout>
    )
}
