/*
  # Fix user profiles policy recursion

  1. Changes
    - Drop existing "Support staff can read all profiles" policy
    - Create new policy that avoids recursion by using auth.jwt() claims
    
  2. Security
    - Maintains RLS security
    - Uses JWT claims for role-based access
    - Preserves existing policies for user access
*/

-- Drop the problematic policy
DROP POLICY IF EXISTS "Support staff can read all profiles" ON public.user_profiles;

-- Create new policy using JWT claims
CREATE POLICY "Support staff can read all profiles"
ON public.user_profiles
FOR SELECT
TO authenticated
USING (
  -- Check if the user has support or admin role in their JWT claims
  (auth.jwt()->>'role' = 'support') OR 
  (auth.jwt()->>'role' = 'admin') OR
  -- Allow users to read their own profile
  (auth.uid() = user_id)
);