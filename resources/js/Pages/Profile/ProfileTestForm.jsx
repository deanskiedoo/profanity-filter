import { useForm } from "@inertiajs/react";

export default function ProfileTestForm() {

    const { data, setData, patch, errors, reset } = useForm({
        username: "",
        bio: ""
    });

    function submit(e) {
        e.preventDefault();

        patch(route("profile.update"), {
            preserveScroll: true,
            onSuccess: () => reset()
        });
    }

    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 transition">

            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
                Profile Moderation Test
            </h3>

            <form onSubmit={submit} className="space-y-4">

                <div>
                    <input
                        type="text"
                        placeholder="Username"
                        value={data.username}
                        onChange={e => setData("username", e.target.value)}
                        className="
                            w-full border rounded p-2
                            bg-white dark:bg-gray-900
                            text-gray-900 dark:text-white
                            border-gray-300 dark:border-gray-700
                            focus:ring-2 focus:ring-blue-500
                        "
                    />

                    {errors.username && (
                        <div className="text-red-500 text-sm mt-1">
                            {errors.username}
                        </div>
                    )}
                </div>

                <div>
                    <textarea
                        placeholder="Bio"
                        value={data.bio}
                        onChange={e => setData("bio", e.target.value)}
                        className="
                            w-full border rounded p-2
                            bg-white dark:bg-gray-900
                            text-gray-900 dark:text-white
                            border-gray-300 dark:border-gray-700
                            focus:ring-2 focus:ring-blue-500
                        "
                    />

                    {errors.bio && (
                        <div className="text-red-500 text-sm mt-1">
                            {errors.bio}
                        </div>
                    )}
                </div>

                <button
                    className="
                        bg-blue-600 hover:bg-blue-700
                        text-white px-4 py-2 rounded
                        transition
                    "
                >
                    Save Test Profile
                </button>

            </form>

        </div>
    );
}
