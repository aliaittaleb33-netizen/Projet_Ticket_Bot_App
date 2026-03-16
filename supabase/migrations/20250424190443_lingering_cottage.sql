/*
  # Add INSERT policy for user_profiles table

  1. Changes
    - Add new RLS policy to allow users to create their own profile
    
  2. Security
    - Policy ensures users can only create profiles with their own user_id
    - Maintains existing security model while adding necessary insert capability
*/

CREATE POLICY "Users can create own profile"
  ON user_profiles
  FOR INSERT
  TO public
  WITH CHECK (auth.uid() = user_id);