$src=$ARGV[0];
#print $src;
@txt=glob "$src/*.txt";
for $file (@txt) {
	@fns=split /[\\\/]/, $file;
	$n=@fns[@fns-1];
	$n=~s/.txt$/.md/;
	print "$n\n";
	open IN, $file;
	open OUT,">","$n";
	print OUT "<!-- Converted from Tonyu2 non-md document -->
\n";
	print OUT while(<IN>);
	close OUT;
	close IN;
}
